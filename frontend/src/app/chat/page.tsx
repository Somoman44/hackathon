import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { SquarePen } from 'lucide-react';
import { Mic } from 'lucide-react';
import { SendHorizontal } from 'lucide-react';


export default function Page() {
  return (
    <>
    <div id="chat" className="flex gap-4 min-h-screen">
    <div id="History" className="flex-1 p-4">
      <h2 className="text-2xl font-bold">History</h2>
    </div>
    <div className="w-px bg-gray-300 mx-2" />
    <div id="chatArea" className="flex-3 p-6 flex flex-col justify-between">
      <div id="changes" className="flex flex-row justify-between items-center">
        <Button variant="outline" className="rounded-full"><SquarePen />New FIR</Button>
        <Button variant="outline" className="rounded-full">print</Button>
      </div>
      <div id="message" className="flex flex-row items-baseline">
        <div id="messageText" className="flex-5 flex items-baseline flex-row pr-3 border border-gray-320 rounded-full">
          <Textarea rows={1} className ="resize-none border border-gray-300 m-1 rounded-full" placeholder="Type your message here." />
          <Button variant="outline" className="p-2 rounded-full h-10 w-10"><Mic /></Button>
        </div>
        <Button id="submit" variant="outline" className="m-2 p-2 rounded-full"><SendHorizontal /></Button>
      </div>

    </div>
    </div>
    </>
  );
}