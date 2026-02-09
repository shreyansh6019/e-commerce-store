'use client'

type Props = {
  label: string
  checked: boolean
  onChange: () => void
}

export default function Checkbox({ label, checked, onChange }: Props) {
  return (
    <label className="flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-50">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-gray-300 text-black focus:ring-0 accent-[#d66f36]"
      />
      <span className="text-sm text-[var(--text-color-hover)]">{label}</span>
    </label>
  )
}