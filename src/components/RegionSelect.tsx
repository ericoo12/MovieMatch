import { REGIONS } from '../lib/regions'

type Props = {
  value: string
  onChange: (region: string) => void
  disabled?: boolean
}

/** Väljer vilket lands streamingutbud som gäller. */
export default function RegionSelect({ value, onChange, disabled }: Props) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-xl bg-slate-800 p-3 text-sm">
      <span>Land</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="cursor-pointer rounded-lg bg-slate-700 px-3 py-1.5 text-slate-100 hover:bg-slate-600 disabled:cursor-default disabled:opacity-60"
      >
        {REGIONS.map((r) => (
          <option key={r.code} value={r.code}>
            {r.name}
          </option>
        ))}
      </select>
    </label>
  )
}
