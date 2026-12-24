/** Cadeiras desenhadas com as mesmas formas do símbolo. Decorativas. */
const C = [
  <><path d="M150 60h44v170h146v44h-30v66h-26v-66h-90v66h-26v-66h-18z" /><path className="p" d="M206 218v-58h84a50 58 0 0 1 50 58z" /></>,
  <><path d="M120 150a34 34 0 0 1 68 0v58h84v-58a34 34 0 0 1 68 0v140h-24v44h-24v-44H168v44h-24v-44h-24z" /><path className="p" d="M200 196v-90a30 40 0 0 1 60 0v90z" /></>,
  <><path className="p" d="M176 60h108a26 26 0 0 1 26 26v84H150V86a26 26 0 0 1 26-26z" /><path d="M140 184h180v40a22 22 0 0 1-22 22h-54v44l62 34-10 18-66-32-66 32-10-18 62-34v-44h-54a22 22 0 0 1-22-22z" /></>,
  <><path d="M96 196h268v36h-24v108h-28V232H148v108h-28V232H96z" /><circle className="p" cx="170" cy="96" r="34" /><path className="p" d="M126 184v-14a44 34 0 0 1 88 0v14z" /><path d="M246 184v-26h72v26z" opacity=".35" /></>,
];
export function Cadeira({ n, className = '' }: { n: number; className?: string }) { return <svg viewBox="60 30 340 340" aria-hidden className={`fill-current [&_.p]:fill-[#F07F5F] ${className}`}>{C[n % C.length]}</svg>; }
