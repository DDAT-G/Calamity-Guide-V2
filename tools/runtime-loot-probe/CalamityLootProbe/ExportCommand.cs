using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Reflection.Emit;
using System.Text.Json;
using Terraria;
using Terraria.GameContent;
using Terraria.GameContent.ItemDropRules;
using Terraria.ID;
using Terraria.ModLoader;

namespace CalamityLootProbe;

public class ExportCommand : ModCommand
{
    public override CommandType Type => CommandType.Chat;
    public override string Command => "lootprobe";
    public override string Usage => "/lootprobe";
    public override string Description => "Read-only export of registered loot rules and condition method evidence";

    public override void Action(CommandCaller caller, string input, string[] args)
    {
        if (Main.netMode != NetmodeID.SinglePlayer) { caller.Reply("Use only in a local single-player audit world."); return; }
        if (!ModLoader.TryGetMod("CalamityMod", out var cal)) { caller.Reply("CalamityMod not loaded."); return; }
        var graph = new RuleGraph();
        var sources = new List<object>();
        var errors = new List<object>();
        void Export(string kind, string key, int type, Func<List<IItemDropRule>> get)
        {
            try { var roots = get(); if (roots.Count > 0) sources.Add(new { kind, key, type, roots = roots.Select(graph.Visit).ToArray() }); }
            catch (Exception e) { errors.Add(new { kind, key, type, error = e.GetType().Name + ": " + e.Message }); }
        }
        // NPC-specific rules are separate from global drops. Never multiply globals into every NPC.
        foreach (var pair in ContentSamples.NpcsByNetId.OrderBy(p => p.Key))
        {
            var n = pair.Value;
            if (n.ModNPC != null && n.ModNPC.Mod.Name != "CalamityMod") continue;
            string key = n.ModNPC == null ? "Terraria/npcs/" + pair.Key : n.ModNPC.Mod.Name + "/" + n.ModNPC.Name;
            Export("npc", key, pair.Key, () => Main.ItemDropsDB.GetRulesForNPCID(pair.Key, false));
        }
        Export("global", "global", 0, () => new GlobalLoot(Main.ItemDropsDB).Get());
        foreach (var pair in ContentSamples.ItemsByType.OrderBy(p => p.Key))
        {
            var item = pair.Value;
            if (item.ModItem != null && item.ModItem.Mod.Name != "CalamityMod") continue;
            string key = item.ModItem == null ? "Terraria/items/" + pair.Key : item.ModItem.Mod.Name + "/" + item.ModItem.Name;
            Export("item", key, pair.Key, () => Main.ItemDropsDB.GetRulesForItemID(pair.Key));
        }
        var ids = ContentSamples.ItemsByType.OrderBy(p=>p.Key).Select(p=>new {type=p.Key,key=p.Value.ModItem==null?"Terraria/items/"+p.Key:p.Value.ModItem.Mod.Name+"/"+p.Value.ModItem.Name}).ToArray();
        var result = new {schema=2, calamityVersion=cal.Version.ToString(), tmlAssembly=typeof(Mod).Assembly.FullName,
            tmlInformationalVersion=typeof(Mod).Assembly.GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion,
            calamityModule=cal.GetType().Assembly.ManifestModule.ModuleVersionId.ToString(),
            loadedMods=ModLoader.Mods.Select(m=>new {name=m.Name,version=m.Version.ToString()}).ToArray(),
            sources, itemIds=ids, nodes=graph.Nodes, errors, graphWarnings=graph.Warnings,
            scope="registered roots, fields, chain graph and condition delegate IL; no condition invocation, no simulated drops, no live world mutation; global-only roots via GlobalLoot.Get"};
        string path = Path.Combine(Main.SavePath, "loot-probe-" + cal.Version + "-" + DateTime.UtcNow.ToString("yyyyMMdd-HHmmss") + ".json");
        File.WriteAllText(path, JsonSerializer.Serialize(result, new JsonSerializerOptions { WriteIndented=true }));
        caller.Reply("Loot evidence saved: " + path);
    }
}

internal sealed class RuleGraph
{
    private readonly Dictionary<object,int> seen = new(ReferenceEqualityComparer.Instance);
    internal List<Dictionary<string,object?>> Nodes { get; } = new();
    internal List<string> Warnings { get; } = new();
    private const int MaxNodes=100000, MaxSequence=10000;
    private static bool Relevant(object v) => v is IItemDropRule || v is IItemDropRuleCondition || v is IItemDropRuleChainAttempt || v is Delegate;
    private static IEnumerable<FieldInfo> Fields(Type t)
    {
        for (Type? c=t; c!=null; c=c.BaseType)
            foreach (var f in c.GetFields(BindingFlags.Public|BindingFlags.NonPublic|BindingFlags.Instance|BindingFlags.DeclaredOnly)) yield return f;
    }
    internal int Visit(object v)
    {
        if (seen.TryGetValue(v,out int existing)) return existing;
        if(Nodes.Count>=MaxNodes) throw new InvalidOperationException("Node limit reached");
        int id=Nodes.Count; seen.Add(v,id);
        var node=new Dictionary<string,object?> {["id"]=id,["type"]=v.GetType().FullName,["kind"]=v is IItemDropRule?"rule":v is IItemDropRuleCondition?"condition":v is Delegate?"delegate":"chain"};
        Nodes.Add(node);
        if(v is Delegate del)
        {
            node["methods"]=del.GetInvocationList().Select(MethodEvidence).ToArray();
            return id;
        }
        // Explicit public interface edges, independent of private field layouts.
        if(v is IItemDropRule rule)node["chains"]=rule.ChainedRules.Select(chain=>new {node=Visit(chain)}).ToArray();
        if(v is IItemDropRuleChainAttempt chainAttempt)node["next"]=new {node=Visit(chainAttempt.RuleToChain)};
        var fields=new Dictionary<string,object?>();node["fields"]=fields;
        foreach(var f in Fields(v.GetType()))
        {
            string key=f.DeclaringType!.FullName+"::"+f.Name;
            try { fields[key]=Value(f.GetValue(v)); }
            catch(Exception e){fields[key]=new {unreadable=e.GetType().Name};Warnings.Add("Field "+key+": "+e.GetType().Name);}
        }
        return id;
    }
    private object? Value(object? v)
    {
        if(v==null || v is string || v is bool || v is int || v is long || v is uint || v is short || v is byte || v is double || v is float || v is decimal) return v;
        if(v.GetType().IsEnum) return v.ToString();
        if(Relevant(v)) return new {node=Visit(v)};
        // Only inspect arrays/lists, not arbitrary enumerable objects or properties.
        if(v is IList list){var result=new List<object?>();int count=Math.Min(list.Count,MaxSequence);for(int i=0;i<count;i++)result.Add(Value(list[i]));if(list.Count>count)Warnings.Add("Sequence truncated");return result;}
        return new {opaqueType=v.GetType().FullName};
    }
    private object MethodEvidence(Delegate del)
    {
        var m=del.Method; string? il=null;var refs=new List<object>();string? error=null;
        try {var bytes=m.GetMethodBody()?.GetILAsByteArray();if(bytes!=null){il=Convert.ToHexString(bytes);Decode(m,bytes,refs);}}
        catch(Exception e){error=e.GetType().Name+": "+e.Message;}
        // Closure captures: only scalar values and rule references, no property access or lambda execution.
        var captures=new Dictionary<string,object?>();
        if(del.Target!=null)foreach(var f in Fields(del.Target.GetType()))try{
            var v=f.GetValue(del.Target);if(v==null||v is string||v.GetType().IsPrimitive||v.GetType().IsEnum)captures[f.Name]=Value(v);
            else captures[f.Name]=new {opaqueType=v.GetType().FullName};
        }catch(Exception e){captures[f.Name]=new {unreadable=e.GetType().Name};}
        return new {method=m.DeclaringType?.FullName+"::"+m.Name,module=m.Module.ModuleVersionId.ToString(),token=SafeToken(m),ilHex=il,references=refs,captures,error};
    }
    private static int? SafeToken(MethodInfo m){try{return m.MetadataToken;}catch{return null;}}
    private static readonly Dictionary<short,OpCode> Ops=typeof(OpCodes).GetFields(BindingFlags.Public|BindingFlags.Static).Where(f=>f.FieldType==typeof(OpCode)).Select(f=>(OpCode)f.GetValue(null)!).GroupBy(o=>o.Value).ToDictionary(g=>g.Key,g=>g.First());
    private static void Decode(MethodInfo m,byte[] b,List<object> refs)
    {
        int i=0;
        while(i<b.Length)
        {
            int start=i;short code=b[i++];if(code==0xFE)code=unchecked((short)(0xFE00|b[i++]));
            if(!Ops.TryGetValue(code,out var op))throw new InvalidDataException("Unknown IL opcode");
            int n=op.OperandType switch {
                OperandType.InlineNone=>0,
                OperandType.ShortInlineBrTarget or OperandType.ShortInlineI or OperandType.ShortInlineVar=>1,
                OperandType.InlineVar=>2,
                OperandType.InlineI8 or OperandType.InlineR=>8,
                OperandType.InlineSwitch=>checked(4+4*BitConverter.ToInt32(b,i)),
                _=>4
            };
            if(i+n>b.Length||n<0)throw new InvalidDataException("Invalid IL operand");
            if(op.OperandType is OperandType.InlineField or OperandType.InlineMethod or OperandType.InlineTok or OperandType.InlineType)
            {
                int token=BitConverter.ToInt32(b,i);
                try{var member=m.Module.ResolveMember(token,m.DeclaringType?.GetGenericArguments(),m.GetGenericArguments());refs.Add(new {offset=start,opcode=op.Name,token,member=member?.DeclaringType?.FullName+"::"+member?.Name});}
                catch(Exception e){refs.Add(new {offset=start,opcode=op.Name,token,unresolved=e.GetType().Name});}
            }
            i+=n;
        }
    }
}
