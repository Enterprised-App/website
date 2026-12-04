import type { Integration } from "../../content/integrations";

// The integration's own SVG logo, or a lettermark tile when we have no clean SVG.
export const IntegrationLogo = ({ i, size = 40 }: { i: Integration; size?: number }) =>
	i.logo ? <img src={`/logos/${i.logo}.svg`} alt="" style={{ width: size * 3.4, height: size }} className="object-contain" />
		: <span className="grid place-items-center rounded-xl bg-[#3a292b] font-semibold text-white" style={{ width: size, height: size, fontSize: size / 2.2 }}>{i.name[0]}</span>;

