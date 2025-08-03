import { useState } from "react";
import ModelViewer from "./ModelViewer";
import MenuSheet from "./MenuSheet";

export default function App() {
  const [part, setPart] = useState("");
  const [model, setModel] = useState("/models/porsche.glb");

  return (
    <div className="flex w-full h-screen bg-zinc-950 text-zinc-100">
      <MenuSheet
        part={part}
        setPart={setPart}
        model={model}
        setModel={setModel}
      />
      <div className="flex-1">
        <ModelViewer part={part} model={model} />
      </div>
    </div>
  );
}
