import React from "react";
import DataTable from "react-data-table-component";

interface TableDataType<T> {
  columns: any[];
  data: any[];
  expandableRows?: boolean;
  selectableRows?: boolean;
  expandableRowsComponent?: any;
  className?: string;
  onSelectedRowsChange?: any;
  disableRow?: any;
  expandableRowDisabled?: ((row: T) => boolean) | null;
  handleSelectedRow?: any;
  pagination?: boolean;
  fixedHeader?: any;
  customStyles?: any;
  progressPending?: boolean;
  paginationTotalRows?: number;
  paginationServer?: boolean;
  onChangePage?: (page: number) => void;
  onChangeRowsPerPage?: (rowsPerPage: number) => void;
  noDataComponent?: React.ReactNode;
}

function BaseDataTable<T>({
  columns,
  data,
  selectableRows,
  expandableRows,
  expandableRowsComponent,
  className,
  onSelectedRowsChange,
  disableRow,
  fixedHeader,
  handleSelectedRow,
  expandableRowDisabled,
  customStyles,
  pagination,
  progressPending,
  paginationTotalRows,
  paginationServer,
  onChangePage,
  onChangeRowsPerPage,
  noDataComponent,
}: TableDataType<T>) {
  return (
    <DataTable
      pagination={pagination}
      columns={columns}
      paginationRowsPerPageOptions={[5, 10, 15, 20, 25, 30]}
      paginationPerPage={10}
      paginationComponentOptions={{ 
        rowsPerPageText: `Showing `,
        rangeSeparatorText: 'of',
        noRowsPerPage: false,
      }}
      paginationTotalRows={paginationTotalRows}
      paginationDefaultPage={1}
      fixedHeader={fixedHeader}
      selectableRowDisabled={disableRow}
      onSelectedRowsChange={onSelectedRowsChange}
      data={data}
      customStyles={customStyles}
      selectableRows={selectableRows}
      expandableRows={expandableRows}
      expandableRowsComponent={expandableRowsComponent}
      className={`${className || ''} w-full`}
      expandableRowDisabled={expandableRowDisabled}
      selectableRowSelected={handleSelectedRow}
      progressPending={progressPending}
      paginationServer={paginationServer}
      onChangePage={onChangePage}
      onChangeRowsPerPage={onChangeRowsPerPage}
      noDataComponent={noDataComponent || (
        <div className="p-4 text-center">No data available</div>
      )}
    />
  );
}

export { BaseDataTable };
export default React.memo(BaseDataTable);