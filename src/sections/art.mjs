// Blueprint-style technical plates used where no photograph has been supplied.
// Replace any plate with a real photograph by giving the item a `photo` index (see README).
const frame = (fig, label, body, vb = '0 0 400 400') => `<svg class="plate" viewBox="${vb}" role="img" aria-label="${label} — technical illustration" preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<g class="plate__grid" stroke-width=".6" opacity=".18">${Array.from({ length: 19 }, (_, i) => `<path d="M${(i + 1) * 40} 0V400M0 ${(i + 1) * 40}H${vb.endsWith(' 400') && vb.startsWith('0 0 800') ? 800 : 400}"/>`).join('')}</g>
<g opacity=".55" stroke-width="1"><path d="M24 44V24h20M376 44V24h-20M24 356v20h20M376 356v20h-20"/></g>
${body}
<text x="30" y="386" class="plate__txt">FIG. ${fig} — ${label.toUpperCase()}</text></svg>`;

const dim = (x, y1, y2) => `<g stroke-width="1" opacity=".5"><path d="M${x} ${y1}V${y2}M${x - 5} ${y1}h10M${x - 5} ${y2}h10"/></g>`;

export const plates = {
  dishwasher: () => frame('05', 'Dishwasher', `
<rect x="110" y="86" width="180" height="228" rx="8"/><path d="M110 124h180"/>
<circle cx="132" cy="105" r="3.5"/><circle cx="148" cy="105" r="3.5"/><circle cx="164" cy="105" r="3.5"/><rect x="226" y="97" width="46" height="16" rx="3"/>
<path d="M138 140h124" stroke-width="3"/>
<rect x="126" y="160" width="148" height="136" rx="4" stroke-dasharray="4 4" opacity=".6"/>
<path d="M146 262h108M146 214h108" opacity=".5"/><path d="M200 214v-14M146 238h108" opacity=".3"/>
<circle cx="200" cy="238" r="7" class="a"/><path d="M150 238h100" class="a"/><path d="M158 228l-6 -10M190 226l-2 -12M210 226l2 -12M242 228l6 -10" class="a" stroke-dasharray="2 3"/>
${dim(330, 86, 314)}`),
  oven: () => frame('06', 'Oven & Range', `
<rect x="88" y="104" width="224" height="206" rx="6"/><path d="M88 144h224"/>
${[130, 170, 230, 270].map((x) => `<circle cx="${x}" cy="124" r="7"/><path d="M${x} 118v4" opacity=".7"/>`).join('')}
<rect x="104" y="160" width="192" height="136" rx="4"/><path d="M120 172h160" stroke-width="3"/>
<rect x="122" y="190" width="156" height="90" rx="3"/>
<path d="M136 262h128" opacity=".5"/><path d="M136 215l10 -9 10 9 10 -9 10 9 10 -9 10 9 10 -9 10 9 10 -9 10 9 10 -9 10 9" class="a"/>
<path d="M150 86h100M164 86v-10M236 86v-10" opacity=".45"/>
${dim(340, 104, 310)}`),
  dryer: () => frame('08', 'Dryer', `
<rect x="104" y="76" width="192" height="256" rx="10"/><path d="M104 128h192"/>
<circle cx="140" cy="102" r="11"/><path d="M140 94v8" /><rect x="186" y="92" width="86" height="20" rx="3"/><path d="M194 102h30" opacity=".6"/>
<circle cx="200" cy="232" r="68"/><circle cx="200" cy="232" r="52" opacity=".6"/><circle cx="200" cy="232" r="38" opacity=".35"/>
<path d="M176 244q8 -14 16 0t16 0t16 0" class="a"/><path d="M176 226q8 -14 16 0t16 0t16 0" class="a"/><path d="M176 208q8 -14 16 0t16 0t16 0" class="a" opacity=".6"/>
<path d="M118 322v10M282 322v10"/>
${dim(330, 76, 332)}`),
  wine: () => frame('09', 'Wine Cooler', `
<rect x="118" y="64" width="164" height="280" rx="8"/><rect x="130" y="76" width="140" height="256" rx="4" opacity=".55"/>
${[100, 156, 212].map((y, r) => `<path d="M134 ${y + 40}h132" opacity=".45"/>${[0, 1].map((k) => { const x = 140 + k * 62 + (r % 2) * 14; return `<g><rect x="${x}" y="${y + 14}" width="44" height="22" rx="9"/><path d="M${x + 44} ${y + 20}h14v10h-14"/></g>`; }).join('')}`).join('')}
<rect x="148" y="292" width="104" height="26" rx="3" class="a"/><path d="M160 305h28" class="a"/><text x="206" y="309" class="plate__txt a-fill">°F</text>
<path d="M126 344v10M274 344v10"/>
${dim(318, 64, 344)}`),
  coffee: () => frame('10', 'Coffee Machine', `
<rect x="86" y="96" width="228" height="200" rx="12"/><path d="M86 140h228" opacity=".6"/>
<rect x="108" y="108" width="84" height="24" rx="4"/><path d="M118 120h30" opacity=".6"/><circle cx="262" cy="120" r="10"/><circle cx="292" cy="120" r="4" class="a"/>
<rect x="182" y="156" width="36" height="22" rx="4"/><path d="M200 178v26" class="a" stroke-dasharray="3 4"/>
<path d="M168 214h64l-6 54q-1 8 -9 8h-34q-8 0 -9 -8z"/><path d="M232 226q18 0 18 14t-18 14"/>
<path d="M186 196q-6 -8 0 -14M214 196q6 -8 0 -14" class="a" opacity=".7"/>
<path d="M120 296v10M280 296v10"/>
${dim(342, 96, 296)}`),
  microwave: () => frame('07', 'Built-In Microwave', `
<rect x="62" y="136" width="276" height="158" rx="8"/>
<rect x="80" y="154" width="160" height="122" rx="4"/><path d="M96 170h128M96 190h128M96 210h128M96 230h128M96 250h128" opacity=".15"/>
<path d="M104 215q10 -12 20 0t20 0t20 0t20 0" class="a"/><path d="M104 235q10 -12 20 0t20 0t20 0t20 0" class="a" opacity=".6"/>
<path d="M252 164v104" stroke-width="3"/><rect x="266" y="154" width="56" height="26" rx="3"/>
${[0, 1, 2].map((r) => [0, 1].map((c) => `<circle cx="${281 + c * 26}" cy="${204 + r * 24}" r="6"/>`).join('')).join('')}
${dim(360, 136, 294)}`),
  yacht: () => frame('11', 'Marine Galley Systems', `
<g stroke-width="1.5">
<path d="M70 262 L742 238 L712 286 Q672 316 592 316 L128 316 Q92 316 80 296 Z"/>
<path d="M92 282 H700" opacity=".4"/>
<path d="M142 258 L170 204 H540 L626 244" />
<path d="M200 204 L224 160 H470 L512 204" />
<path d="M246 160 V132 H404 V160" opacity=".8"/><path d="M290 132 V104 M290 104 h46 M290 114 h46" opacity=".7"/>
<circle cx="344" cy="112" r="5" class="a"/><path d="M344 107v-20M334 92h20" class="a"/>
${[210, 258, 306, 354, 402, 450].map((x) => `<rect x="${x}" y="218" width="34" height="18" rx="4"/>`).join('')}
${[266, 314, 362].map((x) => `<rect x="${x}" y="172" width="32" height="14" rx="3" opacity=".8"/>`).join('')}
<path d="M80 296 L742 262" opacity="0"/></g>
<g class="wave" stroke-width="1.2"><path d="M30 340q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" opacity=".6"/><path d="M0 360q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" opacity=".35"/></g>
`, '0 0 800 400')
};
export const plate = (k) => (plates[k] ? plates[k]() : '');
