import { useMemo, useState } from "react";
import { BookOpen, GraduationCap, Play, Route } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TUTORIALS, getGuideEntries, type Tutorial } from "@/lib/editor-help";
import type { Node } from "@/lib/blocks";

type HelpTab = "tutorials" | "guides";

export function EditorHelp({ scripts, onLoadTutorial }: { scripts: Node[]; onLoadTutorial: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<HelpTab>("tutorials");
  const [tutorialId, setTutorialId] = useState(TUTORIALS[0]!.id);
  const [guideId, setGuideId] = useState<string | null>(null);
  const tutorial = TUTORIALS.find((item) => item.id === tutorialId) ?? TUTORIALS[0]!;
  const guides = useMemo(() => getGuideEntries(scripts), [scripts]);
  const guide = guides.find((item) => item.nodeId === guideId) ?? guides[0];

  const show = (next: HelpTab) => { setTab(next); setOpen(true); };
  const loadTutorial = (item: Tutorial) => {
    onLoadTutorial(item.id);
    setOpen(false);
  };

  return (
    <>
      <button onClick={() => show("tutorials")} className="btn-ghost inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs">
        <GraduationCap className="size-3.5" /> Tutorials
      </button>
      <button onClick={() => show("guides")} className="btn-ghost inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs">
        <BookOpen className="size-3.5" /> Guides{scripts.length > 0 && <span className="text-bright">{guides.length}</span>}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex h-[min(760px,90vh)] max-w-5xl flex-col gap-4 overflow-hidden border-border bg-ink p-4 sm:p-6">
          <DialogHeader className="shrink-0 pr-8">
            <DialogTitle className="font-display text-xl">{tab === "tutorials" ? "Learn by building" : "Guide to your blocks"}</DialogTitle>
            <DialogDescription className="text-steel">
              {tab === "tutorials" ? "Follow the steps, then load a working example into the editor." : "Explanations use the blocks and values currently on your canvas."}
            </DialogDescription>
          </DialogHeader>
          <div className="flex shrink-0 gap-2" role="tablist" aria-label="Editor help">
            <button role="tab" aria-selected={tab === "tutorials"} onClick={() => setTab("tutorials")}
              className={`rounded-lg px-3 py-2 text-xs ring-1 ring-inset ${tab === "tutorials" ? "bg-bright/15 text-bright ring-bright/40" : "text-steel ring-border"}`}>
              Tutorials
            </button>
            <button role="tab" aria-selected={tab === "guides"} onClick={() => setTab("guides")}
              className={`rounded-lg px-3 py-2 text-xs ring-1 ring-inset ${tab === "guides" ? "bg-bright/15 text-bright ring-bright/40" : "text-steel ring-border"}`}>
              Guides for my canvas
            </button>
          </div>

          {tab === "tutorials" ? (
            <div className="grid min-h-0 flex-1 gap-4 md:grid-cols-[250px_1fr]" role="tabpanel">
              <div className="min-h-0 space-y-2 overflow-y-auto pr-1">
                {TUTORIALS.map((item, index) => (
                  <button key={item.id} onClick={() => setTutorialId(item.id)}
                    className={`w-full rounded-xl p-3 text-left ring-1 ring-inset transition-colors ${item.id === tutorial.id ? "bg-bright/10 ring-bright/40" : "bg-card ring-border hover:ring-bright/30"}`}>
                    <span className="text-[10px] uppercase tracking-wider text-steel">Lesson {index + 1} · {item.level}</span>
                    <span className="mt-1 block font-display text-sm font-bold">{item.title}</span>
                  </button>
                ))}
              </div>
              <div className="min-h-0 overflow-y-auto rounded-xl bg-card p-4 ring-1 ring-inset ring-border sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-bright/15 text-bright"><Route className="size-5" /></div>
                  <div>
                    <h2 className="font-display text-xl font-bold">{tutorial.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-steel">{tutorial.description}</p>
                  </div>
                </div>
                <ol className="mt-5 space-y-4">
                  {tutorial.steps.map((step, index) => (
                    <li key={step} className="flex gap-3 text-sm leading-relaxed">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-bright/15 text-xs font-bold text-bright">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 rounded-xl border border-amber/25 bg-amber/10 p-3 text-xs leading-relaxed text-amber">
                  Loading this lesson replaces the current canvas. Export your project first if you want to keep it.
                </div>
                <button onClick={() => loadTutorial(tutorial)} className="btn-voxel mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm">
                  <Play className="size-4" /> Load this tutorial
                </button>
              </div>
            </div>
          ) : (
            <div className="grid min-h-0 flex-1 gap-4 md:grid-cols-[250px_1fr]" role="tabpanel">
              <div className="min-h-0 space-y-1.5 overflow-y-auto pr-1">
                {guides.length === 0 && <p className="rounded-xl bg-card p-4 text-sm leading-relaxed text-steel ring-1 ring-inset ring-border">Add a block to your canvas, then reopen Guides for a personal explanation.</p>}
                {guides.map((item, index) => (
                  <button key={item.nodeId} onClick={() => setGuideId(item.nodeId)}
                    className={`w-full rounded-lg px-3 py-2.5 text-left text-xs ring-1 ring-inset ${guide?.nodeId === item.nodeId ? "bg-bright/10 text-bright ring-bright/40" : "bg-card text-foreground/80 ring-border"}`}
                    style={{ marginLeft: `${Math.min(item.depth, 3) * 8}px`, width: `calc(100% - ${Math.min(item.depth, 3) * 8}px)` }}>
                    <span className="mr-1 text-steel">{index + 1}.</span>{item.title}
                  </button>
                ))}
              </div>
              <div className="min-h-0 overflow-y-auto rounded-xl bg-card p-4 ring-1 ring-inset ring-border sm:p-5">
                {!guide ? (
                  <div className="grid h-full place-items-center text-center">
                    <div>
                      <BookOpen className="mx-auto size-8 text-bright" />
                      <h2 className="mt-3 font-display text-lg font-bold">Your guide starts with a block</h2>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-steel">Drag any event onto the canvas and snap an action inside it. This panel will explain each choice.</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-bright">Selected canvas block</span>
                    <h2 className="mt-1 break-words font-display text-xl font-bold">{guide.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed">{guide.description}</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <section className="rounded-lg bg-ink/60 p-3 ring-1 ring-inset ring-border">
                        <h3 className="text-xs font-bold text-bright">Where it goes</h3>
                        <p className="mt-2 text-xs leading-relaxed text-steel">{guide.placement}</p>
                      </section>
                      <section className="rounded-lg bg-ink/60 p-3 ring-1 ring-inset ring-border">
                        <h3 className="text-xs font-bold text-bright">Try this</h3>
                        <p className="mt-2 text-xs leading-relaxed text-steel">{guide.tip}</p>
                      </section>
                    </div>
                    {guide.fields.length > 0 && (
                      <section className="mt-4">
                        <h3 className="text-sm font-bold">Your inputs</h3>
                        <div className="mt-2 space-y-2">
                          {guide.fields.map((field) => (
                            <div key={field.key} className="rounded-lg bg-ink/60 p-3 ring-1 ring-inset ring-border">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-bold text-bright">{field.key}</span>
                                <code className="max-w-full break-all rounded bg-card px-2 py-1 text-foreground/90">{field.value || "(empty)"}</code>
                              </div>
                              <p className="mt-2 text-[11px] leading-relaxed text-steel">{field.help}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                    <section className="mt-4">
                      <h3 className="text-sm font-bold">Code from this block</h3>
                      <pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg bg-ink/80 p-3 text-[11px] leading-relaxed text-foreground/85 ring-1 ring-inset ring-border"><code>{guide.code || "Add nested blocks to generate code here."}</code></pre>
                    </section>
                  </>
                )}
              </div>
            </div>
          )}
          <p className="shrink-0 text-[11px] leading-relaxed text-steel">Run scripts in a world you can edit. Most examples belong in World Code (F8), not a Code Block.</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
