import Image from "next/image";
import { FeatureImage } from "@/assets/images/index";

export default function SidebarWidget() {
  return (
    <div
      className={`
        mx-auto mb-10 w-full max-w-60 rounded-2xl bg-[#EBEEFF] px-4 py-5 text-center dark:bg-white/[0.03]`}

    >
      <Image src={FeatureImage} alt="Pro Version" width={215} height={215} className="mx-auto mb-3" style={{ marginTop: '-65px' }} />
      <p className="mb-4 text-gray-500 text-theme-sm dark:text-gray-400">
        Upgrade to <span className="font-semibold text-brand-500">PRO</span> for more features.
      </p>
      <a
        href="/pricing"
        target="_blank"
        rel="nofollow"
        className="flex items-center justify-center p-3 font-medium text-white rounded-lg bg-brand-500 text-theme-sm hover:bg-brand-600"
      >
        Upgrade
      </a>
    </div>
  );
}
