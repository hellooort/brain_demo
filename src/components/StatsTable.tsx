interface StatsTableProps {
  stats: Record<string, number>;
  columns?: string[];
}

const COLUMN_LABELS: Record<string, string> = {
  ppg: 'PPG',
  cpg: 'CPG',
  l1pg: 'L1PG',
  l2pg: 'L2PG',
  l3pg: 'L3PG',
  npg: 'NPG',
  pcs: 'PCS',
  hcpg: 'HCPG',
  winRate: 'W%',
};

const COLUMN_DESC: Record<string, string> = {
  ppg: '게임별\n포인트획득',
  cpg: '게임별\n카드획득',
  l1pg: '게임당1레벨\n카드획득',
  l2pg: '게임당2레벨\n카드획득',
  l3pg: '게임당3레벨\n카드획득',
  npg: '게임당귀족\n카드획득',
  pcs: '게임당\n포인트수',
  hcpg: '게임당방해\n카드횟수',
  winRate: '게임당\n1등횟수',
};

export default function StatsTable({ stats, columns }: StatsTableProps) {
  const cols = columns || Object.keys(COLUMN_LABELS);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-yellow-100">
            {cols.map(col => (
              <th key={col} className="px-2 py-1.5 text-center font-bold text-gray-800 border border-gray-300">
                {COLUMN_LABELS[col] || col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white">
            {cols.map(col => (
              <td key={col} className="px-2 py-1.5 text-center border border-gray-300">
                {typeof stats[col] === 'number' ? stats[col].toFixed(2) : '-'}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <div className="mt-2 bg-gray-50 rounded-lg p-2">
        <p className="text-xs font-bold text-gray-500 mb-1">레퍼런스</p>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-1">
          {cols.map(col => (
            <div key={col} className="text-center">
              <div className="text-xs font-bold text-gray-700">{COLUMN_LABELS[col] || col}</div>
              <div className="text-[10px] text-gray-500 whitespace-pre-line">{COLUMN_DESC[col] || ''}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
