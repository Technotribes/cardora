import { openingPath } from "./geometry";

function Backdrop({ field, trim }: { field: string; trim: string }) {
  return (
    <g>
      <rect width="300" height="380" fill="#e9dcc8" />
      <path d={openingPath({ centre: 150, top: 24, bottom: 380, halfWidth: 126, rise: 150, foils: 5 })} fill={field} stroke={trim} strokeWidth="5" />
      <g fill={trim}>
        {[150, 200, 250].flatMap((y) =>
          [46, 66, 234, 254].map((x) => (
            <circle key={`${x}-${y}`} cx={x} cy={x === 66 || x === 234 ? y + 25 : y} r="2.4" />
          )),
        )}
        <path d="M22 26Q44 28 48 50Q26 48 22 26ZM278 26Q256 28 252 50Q274 48 278 26Z" />
      </g>
    </g>
  );
}

export function TurbanPortrait({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 380" aria-hidden="true" focusable="false">
      <Backdrop field="#23406f" trim="#d9b877" />
      <path d="M52 380Q54 296 118 278H182Q246 296 248 380Z" fill="#f1e2c4" />
      <path d="M132 276H168L176 380H124Z" fill="#e3cb9d" />
      <path d="M150 284V380" stroke="#b58a45" strokeWidth="2" />
      {[304, 326, 348, 370].map((y) => (
        <circle key={y} cx="150" cy={y} r="4" fill="#b58a45" />
      ))}
      <path d="M118 278Q134 262 134 246H166Q166 262 182 278Q150 300 118 278Z" fill="#b98261" />
      <path d="M116 280Q150 306 184 280L188 292Q150 320 112 292Z" fill="#b58a45" />
      <path d="M80 380Q92 320 112 296L124 302Q104 336 100 380Z" fill="#6d1f2a" />
      <path d="M108 180Q108 256 150 262Q192 256 192 180Z" fill="#c8906c" />
      <path d="M110 208Q114 258 150 264Q186 258 190 208Q184 234 166 236Q150 230 134 236Q116 234 110 208Z" fill="#3b2b25" />
      <path d="M96 188Q88 126 150 112Q212 126 204 188Q180 164 150 162Q120 164 96 188Z" fill="#6d1f2a" />
      <g fill="none" stroke="#a24a4b" strokeWidth="4" strokeLinecap="round">
        <path d="M102 170Q122 134 172 122M108 178Q140 142 194 142M128 166Q160 150 200 164" />
      </g>
      <path d="M96 188Q120 164 150 162Q180 164 204 188L200 196Q176 174 150 172Q124 174 100 196Z" fill="#b58a45" />
      <path d="M150 164Q138 132 154 88Q168 122 158 164Z" fill="#f1e2c4" stroke="#b58a45" strokeWidth="2" />
      <circle cx="153" cy="158" r="10" fill="#2455a0" stroke="#ecd29b" strokeWidth="3" />
      <path d="M92 332Q150 372 208 332" fill="none" stroke="#f7f0e5" strokeWidth="5" strokeDasharray="1 9" strokeLinecap="round" />
    </svg>
  );
}

export function VeilPortrait({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 380" aria-hidden="true" focusable="false">
      <Backdrop field="#6d1f2a" trim="#d9b877" />
      <path d="M150 106Q70 112 74 214Q74 300 40 380H260Q226 300 226 214Q230 112 150 106Z" fill="#c4623f" />
      <path d="M150 106Q70 112 74 214Q74 300 40 380H52Q90 300 90 214Q88 128 150 124Q212 128 210 214Q210 300 248 380H260Q226 300 226 214Q230 112 150 106Z" fill="#d9b877" />
      <path d="M94 380Q96 304 126 284H174Q204 304 206 380Z" fill="#8f2f3a" />
      <path d="M128 286Q138 270 138 250H162Q162 270 172 286Q150 304 128 286Z" fill="#b98261" />
      <path d="M108 190Q106 150 150 146Q194 150 192 190L188 214H112Z" fill="#3b2b25" />
      <path d="M114 186Q116 160 150 156Q184 160 186 186Q188 246 150 262Q112 246 114 186Z" fill="#c8906c" />
      <path d="M150 152Q124 156 114 192Q130 172 150 166Q170 172 186 192Q176 156 150 152Z" fill="#3b2b25" />
      <path d="M150 148V172" stroke="#ecd29b" strokeWidth="3" />
      <circle cx="150" cy="178" r="7" fill="#2455a0" stroke="#ecd29b" strokeWidth="3" />
      <g fill="#ecd29b">
        <path d="M111 214L104 238H118ZM189 214L182 238H196Z" />
        <circle cx="111" cy="212" r="5" />
        <circle cx="189" cy="212" r="5" />
      </g>
      <path d="M124 290Q150 322 176 290" fill="none" stroke="#ecd29b" strokeWidth="9" strokeLinecap="round" />
      <path d="M112 300Q150 366 188 300" fill="none" stroke="#ecd29b" strokeWidth="5" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M150 312L160 326L150 342L140 326Z" fill="#2455a0" stroke="#ecd29b" strokeWidth="2.4" />
    </svg>
  );
}
