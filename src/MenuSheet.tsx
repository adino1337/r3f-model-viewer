import { useState, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Combobox } from "@/components/ui/combobox";
import { Mesh } from "three";

interface Props {
  setPart: (part: string) => void;
  setModel: (model: string) => void;
  part: string;
  model: string;
}

const modelOptions = [
  { label: "Human", value: "/models/human.glb" },
  { label: "Hydraulic press - high res", value: "/models/hyd_high.glb" },
  { label: "Hydraulic press - low res", value: "/models/hyd_low.glb" },
  { label: "Mazda", value: "/models/mazda.glb" },
  { label: "Microwave", value: "/models/micro.glb" },
  { label: "Porsche", value: "/models/porsche.glb" },
];

export default function MenuSheet({ setPart, part, model, setModel }: Props) {
  const [open, setOpen] = useState(false);
  const gltf = useGLTF(model, true);

  const meshNames = useMemo(() => {
    const names: string[] = [];
    gltf.scene.traverse((child) => {
      if (child instanceof Mesh) {
        names.push(child.name);
      }
    });
    return names;
  }, [gltf]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="absolute top-4 left-4 z-10">Menu</Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-80 bg-zinc-900 text-white p-4 flex flex-col h-full max-h-screen"
      >
        <div className="mb-4">
          <h2 className="text-2xl font-semibold mb-4">Model Control</h2>

          <label className="text-sm font-medium">Select Model</label>
          <Combobox
            data={modelOptions}
            value={model}
            onChange={(v) => {
              setModel(v);
              setPart("");
            }}
            placeholder="Select model"
            className="mt-4"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2">
          {meshNames.map((name) => (
            <Button
              variant={part === name ? "secondary" : "ghost"}
              key={name}
              className="w-full justify-start"
              onClick={() => setPart(name)}
            >
              {name}
            </Button>
          ))}
        </div>

        <div className="mt-4">
          <Separator className="my-2" />
          <Button
            variant="outline"
            className="w-full text-zinc-800"
            onClick={() => setPart("")}
          >
            Clear Selection
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
