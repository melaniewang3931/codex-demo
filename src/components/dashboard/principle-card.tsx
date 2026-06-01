import { Card } from "@/components/ui/card";

export function PrincipleCard() {
  return (
    <Card className="rounded-[30px] bg-gradient-to-b from-white to-slate-50 p-6">
      <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Dashboard principle</div>
      <h3 className="mt-2 text-[34px] font-semibold">一张网页完成三种决策</h3>
      <ul className="mt-5 space-y-2 pl-5 text-lg leading-8 text-slate-500">
        <li className="list-disc">昨晚睡得怎么样</li>
        <li className="list-disc">今天该怎么练</li>
        <li className="list-disc">今晚该怎么调</li>
      </ul>
    </Card>
  );
}
