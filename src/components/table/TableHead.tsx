import Heading from '@/src/components/core/typography/Heading'

// the names of the columns, the same number of columns as the rows under it
const TableHead = ({ columns }: { columns: string[] }) => (
  <div className="hidden md:block border-b-1 border-b-light-grey-alt border-solid pl-4 pr-10 pb-3 pt-2">
    <div className="grid" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
      {columns.map((column, index) => (
        <Heading key={index} text={column} variant="2" size="sm" color="grey" weight="medium" />
      ))}
    </div>
  </div>
)

export default TableHead
