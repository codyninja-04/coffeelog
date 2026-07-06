import { colorForTag } from '@/lib/flavor-wheel/sca-wheel';
import { humanize } from '@/lib/format';

// Read only display of flavour tags as SCA coloured chips. Used on coffee
// profiles, journal cards and anywhere we show a saved selection.
export function FlavorChips({
  tags,
  size = 'sm',
}: {
  tags: string[];
  size?: 'sm' | 'xs';
}) {
  if (!tags.length) return null;
  const pad = size === 'xs' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]';
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => {
        const color = colorForTag(tag);
        return (
          <span
            key={tag}
            className={`inline-flex items-center rounded-full font-semibold uppercase tracking-wider ${pad}`}
            style={{ backgroundColor: `${color}22`, color, border: `1px solid ${color}55` }}
          >
            {humanize(tag)}
          </span>
        );
      })}
    </div>
  );
}
