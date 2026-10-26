export function WalletPattern() {
  return <svg aria-hidden="true" className="wallet-pattern" viewBox="0 0 400 640" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke="currentColor" strokeWidth="0.65">
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-60+i*4} 120 C ${80+i*3} ${-70+i*7}, ${370-i*2} ${140+i*5}, 420 240 S ${260-i*2} ${390+i*5}, 90 ${330+i*7} S ${-100+i*5} 530, 220 ${620+i*2} S 440 400, 430 680`} />)}
      {Array.from({ length: 12 }, (_, i) => <ellipse key={`r${i}`} cx="210" cy="275" rx={35+i*7} ry={50+i*8} transform={`rotate(${i*5} 210 275)`}/>)}
    </g>
  </svg>;
}
