import Image from "next/image";

/** The school logo. The master files for print and other uses are in /brand. */
export function Crest() {
  return <Image className="crest" src="/media/logo.webp" alt="" width={128} height={150} loading="eager" />;
}
