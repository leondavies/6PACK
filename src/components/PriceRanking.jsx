// Shared by the creatine and whey price pages. Tubs come from rankCreatine or rankWhey.
export const money = (n) => `$${n.toFixed(2)}`;
export const cost = (tub) => `${money(tub.best.total)}${tub.best.delivery === null ? ' plus delivery' : ' delivered'}`;
const day = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const th = 'py-2 pr-3 align-bottom font-bold';
const td = 'py-3 pr-3 align-top';

export function ShopLink({ tub, cta, children }) {
  return (
    <a href={tub.best.url} target="_blank" rel="nofollow noopener noreferrer" data-cta={`${cta}_${tub.best.shop}`} className="link">{children}</a>
  );
}

export function PriceRanking({ tubs, cta, heading, per, format = money }) {
  return (
    <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={`${heading} prices, cheapest first`}>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className={`${th} sm:w-2/5`}>{heading}</th>
            <th scope="col" className={th}>Cheapest shop</th>
            <th scope="col" className={th}>Delivered</th>
            <th scope="col" className="py-2 align-bottom font-bold">Per {per}</th>
          </tr>
        </thead>
        <tbody>
          {tubs.map((tub) => (
            <tr key={tub.id} className="border-b border-gray-200">
              <th scope="row" className={`${td} font-medium`}>
                {tub.name}
                <span className="block text-sm font-normal text-gray-600">{tub.size}{tub.tested && ', '}
                  {tub.listing
                    ? <a href={tub.listing} target="_blank" rel="noopener noreferrer" data-cta={`${cta}_tester`} className="link">{tub.tested}</a>
                    : tub.tested}</span>
              </th>
              <td className={td}>
                <ShopLink tub={tub} cta={cta}>{tub.best.name}</ShopLink>
                <span className="block text-sm text-gray-600">{day(tub.best.checked)}</span>
              </td>
              <td className={td}>{tub.best.delivery === null ? `${money(tub.best.total)} plus delivery` : money(tub.best.total)}</td>
              <td className="py-3 align-top font-bold">{tub.best.delivery === null && 'from '}{format(tub.best.perDose)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
