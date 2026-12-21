"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, SkipForward, Gauge, Video, ChevronDown, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ALGO_DEFAULTS } from "@/data/algoDefaults";
import PseudocodeDisplay from "@/components/algorithm/PseudocodeDisplay";
import StepChain from "@/components/algorithm/StepChain";
import GraphVisualization from "@/components/algorithm/GraphVisualization";
import TreeVisualization from "@/components/algorithm/TreeVisualization";

const speedOptions = [
  { label: "0.5x", value: 1600 },
  { label: "1x", value: 800 },
  { label: "2x", value: 400 },
  { label: "4x", value: 200 },
];

const CATEGORY_MAP = {
  "bubble-sort":"sorting","quick-sort":"sorting","merge-sort":"sorting",
  "insertion-sort":"sorting","counting-sort":"sorting","radix-sort":"sorting","quantum-sort":"sorting",
  "selection-sort":"sorting","heap-sort":"sorting",
  "binary-search":"searching","linear-search":"searching","neural-clusterer":"searching",
  "binary-search-recursive":"searching","jump-search":"searching","interpolation-search":"searching",
  "bfs":"graph","dfs":"graph","dijkstras-algorithm":"graph",
  "kruskals-algorithm":"graph","topological-sort":"graph","adaptive-pathfinder":"graph",
  "bellman-ford":"graph","prims-algorithm":"graph",
  "binary-search-tree":"tree",
  "fibonacci":"dp","knapsack":"dp","longest-common-subsequence":"dp",
  "n-queens":"backtracking","fisher-yates-shuffle":"shuffling",
  "activity-selection":"greedy","huffman-coding":"greedy","fractional-knapsack":"greedy",
  "merge-sort-dnc":"sorting",
  "pricing-algorithm":"business","recommendation-algorithm":"business",
  "routing-algorithm":"business","fraud-algorithm":"business","forecasting-algorithm":"business",
};

const GRAPHS = {
  bfs:{nodes:[{id:"A",x:200,y:50},{id:"B",x:100,y:130},{id:"C",x:300,y:130},{id:"D",x:50,y:220},{id:"E",x:150,y:220},{id:"F",x:350,y:220}],edges:[{from:"A",to:"B"},{from:"A",to:"C"},{from:"B",to:"D"},{from:"B",to:"E"},{from:"C",to:"F"}]},
  dijkstras:{nodes:[{id:"S",x:200,y:50},{id:"A",x:100,y:150},{id:"B",x:300,y:150},{id:"C",x:100,y:250},{id:"D",x:300,y:250}],edges:[{from:"S",to:"A",weight:4},{from:"S",to:"B",weight:2},{from:"A",to:"C",weight:3},{from:"B",to:"D",weight:5},{from:"A",to:"B",weight:1}]},
  kruskals:{nodes:[{id:"A",x:100,y:80},{id:"B",x:300,y:80},{id:"C",x:100,y:220},{id:"D",x:300,y:220},{id:"E",x:200,y:150}],edges:[{from:"A",to:"B",weight:6},{from:"A",to:"C",weight:1},{from:"B",to:"D",weight:3},{from:"C",to:"D",weight:4},{from:"C",to:"E",weight:2},{from:"B",to:"E",weight:5}]},
  "topological-sort":{nodes:[{id:"5",x:200,y:50},{id:"7",x:100,y:140},{id:"3",x:300,y:140},{id:"11",x:150,y:240},{id:"2",x:280,y:240}],edges:[{from:"5",to:"7"},{from:"5",to:"3"},{from:"7",to:"11"},{from:"3",to:"11"},{from:"3",to:"2"}]},
  "adaptive-pathfinder":{nodes:[{id:"S",x:60,y:150},{id:"1",x:170,y:70},{id:"2",x:170,y:230},{id:"3",x:300,y:100},{id:"4",x:300,y:200},{id:"T",x:400,y:150}],edges:[{from:"S",to:"1",weight:2},{from:"S",to:"2",weight:5},{from:"1",to:"3",weight:3},{from:"2",to:"4",weight:1},{from:"3",to:"T",weight:4},{from:"4",to:"T",weight:2},{from:"1",to:"2",weight:1}]},
};
const TREE_DATA = {"binary-search-tree":[8,3,10,1,6,14,4,7,13]};

function cmp(a,b){return typeof a==="number"&&typeof b==="number"?a>b:String(a)>String(b)}
function eq(a,b){return typeof a==="number"&&typeof b==="number"?a===b:String(a)===String(b)}
function lt(a,b){return typeof a==="number"&&typeof b==="number"?a<b:String(a)<String(b)}

function bubbleSortSteps(arr){
  const s=[],a=[...arr],n=a.length,sorted=[];
  s.push({data:[...a],sorted:[],highlighted:[],description:"Initial array",codeLine:0});
  for(let i=0;i<n-1;i++){
    for(let j=0;j<n-i-1;j++){
      s.push({data:[...a],sorted:[...sorted],highlighted:[j,j+1],i:j,j:j+1,description:`Compare ${a[j]} and ${a[j+1]}`,codeLine:4});
      if(cmp(a[j],a[j+1])){[a[j],a[j+1]]=[a[j+1],a[j]];
        s.push({data:[...a],sorted:[...sorted],highlighted:[j,j+1],i:j,j:j+1,description:`Swap → ${a[j]}, ${a[j+1]}`,codeLine:5});}
    }
    sorted.push(n-i-1);
  }
  sorted.push(0);
  s.push({data:[...a],sorted:[...sorted],highlighted:[],description:"Sorted!",codeLine:10});
  return s;
}

function linearSearchSteps(arr,target){
  const s=[];
  s.push({data:[...arr],sorted:[],highlighted:[],searchTarget:target,description:`Find "${target}"`,codeLine:0});
  for(let i=0;i<arr.length;i++){
    s.push({data:[...arr],sorted:[],highlighted:[i],searchTarget:target,i,description:`Check [${i}]: ${arr[i]}`,codeLine:2});
    if(eq(arr[i],target)){s.push({data:[...arr],sorted:[],highlighted:[i],searchTarget:target,i,found:true,description:`Found at index ${i}!`,codeLine:3});return s;}
  }
  s.push({data:[...arr],sorted:[],highlighted:[],searchTarget:target,found:false,description:`"${target}" not found`,codeLine:6});
  return s;
}

function binarySearchSteps(arr,target){
  const s=[];
  const sorted=[...arr].sort((a,b)=>typeof a==="number"?a-b:String(a).localeCompare(String(b)));
  s.push({data:[...sorted],sorted:[],highlighted:[],searchTarget:target,description:`Find "${target}" in sorted array`,codeLine:0});
  let left=0,right=sorted.length-1,visited=[];
  while(left<=right){
    const mid=Math.floor((left+right)/2);
    s.push({data:[...sorted],sorted:[...visited],highlighted:[mid],searchTarget:target,left,right,searchIndex:mid,description:`mid=${mid} → ${sorted[mid]}`,codeLine:4});
    if(eq(sorted[mid],target)){s.push({data:[...sorted],sorted:[...visited],highlighted:[mid],searchTarget:target,left,right,searchIndex:mid,found:true,description:`Found at index ${mid}!`,codeLine:7});return s;}
    else if(lt(sorted[mid],target)){left=mid+1;s.push({data:[...sorted],sorted:[...visited],highlighted:[],searchTarget:target,left,right,description:`${sorted[mid]} < ${target} → right`,codeLine:9});}
    else{right=mid-1;s.push({data:[...sorted],sorted:[...visited],highlighted:[],searchTarget:target,left,right,description:`${sorted[mid]} > ${target} → left`,codeLine:11});}
    visited.push(mid);
  }
  s.push({data:[...sorted],sorted:[...visited],highlighted:[],searchTarget:target,found:false,description:`"${target}" not found`,codeLine:15});
  return s;
}

function genGraphSteps(slug){
  const g=GRAPHS[slug];if(!g)return[];
  const adj={};g.nodes.forEach(n=>{adj[n.id]=[]});g.edges.forEach(e=>{adj[e.from].push(e.to);adj[e.to].push(e.from)});
  const s=[];
  s.push({data:[],sorted:[],highlighted:[],visited:[],current:null,description:"Start traversal",codeLine:0});
  if(slug==="bfs"||slug==="adaptive-pathfinder"){
    const vis=[];const q=["S"];
    s.push({data:[],sorted:[],highlighted:[],visited:[],current:null,frontier:["S"],description:"Queue: [S]",codeLine:1});
    while(q.length>0){const n=q.shift();if(vis.includes(n))continue;vis.push(n);s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:n,frontier:[...q],description:`Visit ${n}`,codeLine:3});for(const nb of adj[n]){if(!vis.includes(nb)&&!q.includes(nb))q.push(nb);}if(q.length>0)s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:null,frontier:[...q],description:`Queue: [${q.join(", ")}]`,codeLine:5});}
    s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:null,description:"Done!",codeLine:7});
  }else if(slug==="dfs"){
    const vis=[];function dfs(n){vis.push(n);s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:n,description:`Visit ${n}`,codeLine:3});for(const nb of adj[n]){if(!vis.includes(nb)){s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:n,description:`Edge ${n}→${nb}`,codeLine:5});dfs(nb);}}}
    dfs("A");s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:null,description:"Done!",codeLine:7});
  }else if(slug==="dijkstras"){
    const dist={},prev={},vis=[];g.nodes.forEach(n=>{dist[n.id]=Infinity;prev[n.id]=null});dist["S"]=0;
    s.push({data:[],sorted:[],highlighted:[],visited:[],current:null,description:"Init: S=0, others=∞",codeLine:1});
    for(let i=0;i<g.nodes.length;i++){let u=null;for(const n of g.nodes)if(!vis.includes(n.id)&&(u===null||dist[n.id]<dist[u]))u=n.id;if(u===null||dist[u]===Infinity)break;vis.push(u);s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:u,description:`Select ${u} (d=${dist[u]})`,codeLine:3});for(const v of adj[u]){const edge=g.edges.find(e=>(e.from===u&&e.to===v)||(e.from===v&&e.to===u));const w=edge?.weight||1;if(dist[u]+w<dist[v]){dist[v]=dist[u]+w;prev[v]=u;s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:u,description:`Update ${v}: ${dist[v]} via ${u}`,codeLine:5});}}}
    s.push({data:[],sorted:[],highlighted:[],visited:[...vis],current:null,description:"Shortest paths found!",codeLine:7});
  }else if(slug==="kruskals"){
    const se=[...g.edges].sort((a,b)=>(a.weight||1)-(b.weight||1));const p={};g.nodes.forEach(n=>{p[n.id]=n.id});function find(x){return p[x]===x?x:(p[x]=find(p[x]))}function union(a,b){p[find(a)]=find(b)}const mst=[];
    s.push({data:[],sorted:[],highlighted:[],visited:[],mstEdges:[],description:"Sort edges by weight",codeLine:1});
    for(const e of se){s.push({data:[],sorted:[],highlighted:[],visited:[],mstEdges:[...mst],activeEdges:[[e.from,e.to]],description:`Check ${e.from}→${e.to} (w=${e.weight})`,codeLine:3});if(find(e.from)!==find(e.to)){union(e.from,e.to);mst.push([e.from,e.to]);s.push({data:[],sorted:[],highlighted:[],visited:[],mstEdges:[...mst],description:`Add ${e.from}→${e.to}`,codeLine:5});}else{s.push({data:[],sorted:[],highlighted:[],visited:[],mstEdges:[...mst],description:`Skip ${e.from}→${e.to} (cycle)`,codeLine:7});}}
    s.push({data:[],sorted:[],highlighted:[],visited:[],mstEdges:[...mst],description:"MST complete!",codeLine:9});
  }else if(slug==="topological-sort"){
    const inDeg={};g.nodes.forEach(n=>{inDeg[n.id]=0});g.edges.forEach(e=>{inDeg[e.to]++});const q=g.nodes.filter(n=>inDeg[n.id]===0).map(n=>n.id);const sorted=[];
    s.push({data:[],sorted:[],highlighted:[],visited:[],frontier:[...q],description:"Find in-degree 0",codeLine:1});
    while(q.length>0){const n=q.shift();sorted.push(n);s.push({data:[],sorted:[...sorted],highlighted:[],visited:[...sorted],current:n,description:`Process ${n}`,codeLine:3});for(const nb of adj[n]){inDeg[nb]--;if(inDeg[nb]===0)q.push(nb);}}
    s.push({data:[],sorted:[...sorted],highlighted:[],visited:[...sorted],current:null,description:`Order: ${sorted.join(" → ")}`,codeLine:7});
  }
  return s;
}

function genTreeSteps(slug){
  const arr=TREE_DATA[slug];if(!arr)return[];
  const s=[];
  s.push({data:[...arr],sorted:[],highlighted:[],visited:[],current:null,description:`Build tree from [${arr.join(", ")}]`,codeLine:0});
  for(let i=0;i<arr.length;i++)s.push({data:[...arr],sorted:[],highlighted:[],visited:arr.slice(0,i+1),current:arr[i],description:`Insert ${arr[i]}`,codeLine:2});
  s.push({data:[...arr],sorted:[],highlighted:[],visited:[...arr],current:null,found:arr[0],description:"Tree complete!",codeLine:8});
  return s;
}

function genSteps(algo,arr,target){
  const cat=CATEGORY_MAP[algo?.slug]||"sorting";
  if(cat==="searching"){if(algo.slug==="binary-search")return binarySearchSteps(arr,target);return linearSearchSteps(arr,target);}
  if(cat==="sorting")return bubbleSortSteps(arr);
  if(cat==="graph")return genGraphSteps(algo.slug);
  if(cat==="tree")return genTreeSteps(algo.slug);
  return [{data:[...arr],sorted:[],highlighted:[],description:"Ready",codeLine:0}];
}

export default function AlgorithmVisualizer({ algorithm, title }) {
  const slug = algorithm?.slug || "";
  const category = CATEGORY_MAP[slug] || "sorting";
  const isGraph = category === "graph";
  const isTree = category === "tree";
  const isSearching = category === "searching";

  const defaults = ALGO_DEFAULTS[slug] || { data: [6, 7, 8, 3, 5, 9, 4], label: "Numbers" };

  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [activeSteps, setActiveSteps] = useState([]);
  const [searchTarget, setSearchTarget] = useState(defaults.target || "");
  const [targetIndex, setTargetIndex] = useState(0);
  const [targetOpen, setTargetOpen] = useState(false);
  const targetRef = useRef(null);
  const timerRef = useRef(null);
  const delay = speedOptions.find((s) => s.label === speed + "x")?.value || 800;
  const pseudocode = algorithm?.code?.pseudocode || "";

  const currentArray = defaults.data;

  useEffect(() => {
    if (!targetOpen) return;
    const h = (e) => { if (targetRef.current && !targetRef.current.contains(e.target)) setTargetOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [targetOpen]);

  useEffect(() => {
    if (!isPlaying || currentStep >= activeSteps.length - 1) return;
    timerRef.current = setTimeout(() => setCurrentStep((s) => s + 1), delay);
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, currentStep, activeSteps.length, delay]);

  useEffect(() => {
    if (!isPlaying || currentStep < activeSteps.length - 1) return;
    const id = setTimeout(() => setIsPlaying(false), 0);
    return () => clearTimeout(id);
  }, [currentStep, activeSteps.length, isPlaying]);

  const run = (arr, target) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsPlaying(false); setSpeed(1);
    setActiveSteps(genSteps(algorithm, arr, target));
    setCurrentStep(0);
  };

  const handlePlay = () => {
    if (currentStep >= activeSteps.length - 1) setCurrentStep(0);
    setIsPlaying(!isPlaying);
  };
  const handleReset = () => { setCurrentStep(0); setIsPlaying(false); };
  const handleNext = () => { if (currentStep < activeSteps.length - 1) setCurrentStep(currentStep + 1); };

  const handleSuggest = () => {
    const arr = defaults.data;
    const target = isSearching ? (defaults.target || arr[0]) : searchTarget;
    if (isSearching) setSearchTarget(target);
    run(arr, target);
  };

  const handleRun = () => {
    const arr = defaults.data;
    run(arr, searchTarget || defaults.target || arr[0]);
  };

  const handleTargetSelect = (val) => { setSearchTarget(val); setTargetOpen(false); run(currentArray, val); };
  const handleTargetRandom = () => {
    const t = currentArray[targetIndex % currentArray.length];
    setTargetIndex((i) => i + 1);
    setSearchTarget(t);
    setTargetOpen(false);
    run(currentArray, t);
  };

  const step = activeSteps[currentStep];
  const uniqueTargets = currentArray.filter((v, i, arr) => arr.findIndex((x) => String(x) === String(v)) === i);

  const mainView = isGraph ? (
    <div className="flex items-center justify-center p-4 min-h-[280px]">
      {step ? <GraphVisualization step={step} graph={GRAPHS[slug]} /> : <p className="text-gray-400 text-sm">Click play to start</p>}
    </div>
  ) : isTree ? (
    <div className="flex items-center justify-center p-4 min-h-[280px]">
      {step ? <TreeVisualization step={step} treeData={TREE_DATA[slug]} /> : <p className="text-gray-400 text-sm">Click play to start</p>}
    </div>
  ) : step ? (
    <div className="p-4">
      {isSearching && (
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Target:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-bold ${step.found ? "bg-green-500 text-white" : step.found === false ? "bg-gray-400 text-white" : "bg-kitahub-purple text-white"}`}>
            {step.searchTarget ?? "—"}
          </span>
        </div>
      )}
      <StepChain steps={activeSteps} currentStep={currentStep} visibleCount={isGraph || isTree ? 1 : 4} />
      <p className="text-center mt-3 text-sm text-gray-600 dark:text-gray-400 font-medium">{step.description}</p>
    </div>
  ) : (
    <div className="flex items-center justify-center p-4 min-h-[200px]">
      <p className="text-gray-400 text-sm">Click play or use controls below</p>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-gray-900 dark:text-white">{title || "How It Works"}</h3>
          <span className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${
            isSearching ? "bg-kitahub-purple/10 text-kitahub-purple" :
            isGraph ? "bg-blue-500/10 text-blue-500" :
            isTree ? "bg-green-500/10 text-green-500" :
            "bg-kitahub-navy/10 text-kitahub-navy dark:bg-kitahub-gold/10 dark:text-kitahub-gold"
          }`}>
            {isSearching ? "Search" : isGraph ? "Graph" : isTree ? "Tree" : category === "sorting" ? "Sort" : category.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button disabled title="Video coming soon" className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-gray-700 rounded-lg cursor-not-allowed opacity-50">
            <Video className="w-3 h-3" /> Video
          </button>
          <div className="flex items-center gap-1">
            <Gauge className="w-3 h-3 text-gray-400" />
            {speedOptions.map((opt) => (
              <button key={opt.label} onClick={() => setSpeed(parseFloat(opt.label))} className={`px-2 py-0.5 text-[10px] font-semibold rounded transition-colors ${
                speed === parseFloat(opt.label) ? "bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900" : "bg-gray-100 dark:bg-gray-700 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              }`}>{opt.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[300px]">
        <div className="lg:w-1/2 p-3 lg:border-r border-b lg:border-b-0 border-gray-200 dark:border-gray-700">
          <div className="h-[280px] lg:h-full">
            <PseudocodeDisplay code={pseudocode} currentStep={currentStep} steps={activeSteps} />
          </div>
        </div>
        <div className="lg:w-1/2">
          {mainView}
        </div>
      </div>

      {!isGraph && !isTree && isSearching && (
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Find:</span>
          <div ref={targetRef} className="relative">
            <button onClick={() => setTargetOpen(!targetOpen)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-kitahub-purple/10 text-kitahub-purple rounded-lg hover:bg-kitahub-purple/20 transition-colors">
              <span>{searchTarget || "Target"}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${targetOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {targetOpen && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="absolute top-full left-0 mt-1 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-1 z-50">
                  <button onClick={handleTargetRandom} className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-kitahub-gold hover:bg-gray-50 dark:hover:bg-gray-700"><Lightbulb className="w-3 h-3" />Next target</button>
                  <div className="border-t border-gray-100 dark:border-gray-700 my-1" />
                  {uniqueTargets.map((t) => (
                    <button key={String(t)} onClick={() => handleTargetSelect(t)} className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs transition-colors ${String(searchTarget) === String(t) ? "bg-kitahub-purple/10 text-kitahub-purple font-semibold" : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"}`}>
                      <span className="font-mono">{typeof t === "string" ? t.slice(0, 8) : t}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button onClick={handleSuggest} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-kitahub-gold/10 text-kitahub-gold rounded-lg hover:bg-kitahub-gold/20 transition-colors ml-auto">
            <Lightbulb className="w-3 h-3" />Suggest
          </button>
        </div>
      )}

      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <div className="text-xs text-gray-500 font-mono">
          Step {currentStep + 1} / {activeSteps.length || 1}
        </div>
        <div className="flex gap-2">
          <button onClick={handleReset} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"><RotateCcw className="w-4 h-4" /></button>
          <button onClick={handleNext} disabled={currentStep >= activeSteps.length - 1} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-30"><SkipForward className="w-4 h-4" /></button>
          <button onClick={handlePlay} className="p-2 rounded-lg bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 hover:opacity-90 transition-opacity">
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
