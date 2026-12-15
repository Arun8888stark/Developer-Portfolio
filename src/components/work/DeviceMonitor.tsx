import type { Media } from "@/types/content";
import { ScreenPlaceholder } from "./ScreenPlaceholder";
import { ShowcaseMedia } from "./ShowcaseMedia";

const metal = "linear-gradient(180deg, #dcdce0 0%, #a4a4ab 55%, #82828a 100%)";

/** A tilted desktop monitor that settles flat on hover. Only transform is animated. */
export function DeviceMonitor({ name, media }: { name: string; media?: Media }) {
  return (
    <div className="group relative mx-auto w-full max-w-xl [perspective:1400px]">
      <div className="origin-bottom transition-transform duration-700 ease-out [transform:rotateY(-9deg)_rotateX(2deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)] motion-reduce:transition-none motion-reduce:[transform:none]">
        <div className="rounded-[1.4rem] border border-white/10 bg-[#0b0b0d] p-2.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)] sm:p-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface-2">
            {media ? <ShowcaseMedia media={media} name={name} /> : <ScreenPlaceholder name={name} />}
          </div>
        </div>
      </div>

      {/* stand and base */}
      <div
        aria-hidden="true"
        style={{ background: metal, clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0 100%)" }}
        className="mx-auto h-12 w-20 sm:h-14 sm:w-24"
      />
      <div
        aria-hidden="true"
        style={{ background: metal }}
        className="mx-auto h-2.5 w-40 rounded-full shadow-[0_18px_30px_-12px_rgba(0,0,0,0.6)] sm:w-48"
      />
    </div>
  );
}
