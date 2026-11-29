import { scrollToId } from "../lib";

export default function Logo() {
  return (
    <button
      type="button"
      onClick={() => scrollToId("home")}
      aria-label="Back to top"
      className="fixed top-5 left-5 z-50 grid size-7 place-items-center rounded-md font-serif text-xl italic leading-none text-fg"
    >
      DM
    </button>
  );
}
