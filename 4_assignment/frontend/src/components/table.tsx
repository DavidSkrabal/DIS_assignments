
interface TableProps<T> {
    headers: string[];
    dataKeys: (keyof T)[];
    data: T[];
    onDelete: (item: T) => void;
    onEdit?: (item: T) => void;
    onPrev?: () => void;
    onNext?: () => void;
    disablePrev?: boolean;
    disableNext?: boolean;
    currentPage?: number;
}

export default function DataTable<T extends Record<string, any>>({ 
    headers,
    dataKeys,
    data,
    onDelete,
    onEdit,
    onPrev,
    onNext,
    disablePrev,
    disableNext,
    currentPage,
}: TableProps<T>) {
    return (
        <div>
            <div className="table-responsive">
                <table className="table table-bordered table-hover mb-0">
                    <thead className="table-light">
                        <tr>
                            {headers.map((header, index) => (
                                <th 
                                    key={index} 
                                    className="text-start align-middle"
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex} className="hover:bg-gray-50">
                                 <td className="align-middle text-center">
                                    <button 
                                        className="btn btn-danger btn-sm"
                                        onClick={() => onDelete(row)}
                                    >
                                        Delete
                                    </button>
                                </td>
                                <td className="align-middle text-center">
                                    <button 
                                        className="btn btn-primary btn-sm"
                                        onClick={() => onEdit && onEdit(row)}
                                    >
                                        Edit
                                    </button>
                                </td>
                                {dataKeys.map((key, colIndex) => (
                                    <td key={colIndex} className="align-middle">
                                        {row[key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {(onPrev || onNext) && (
                <div className="d-flex justify-content-between align-items-center mt-2">
                    <button
                        className="btn btn-primary"
                        onClick={onPrev}
                        disabled={disablePrev}
                    >
                        Previous
                    </button>

                    {currentPage !== undefined && (
                        <span className="text-muted small">Page {currentPage}</span>
                    )}

                    <button
                        className="btn btn-primary"
                        onClick={onNext}
                        disabled={disableNext}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}