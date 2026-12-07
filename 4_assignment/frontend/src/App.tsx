import { useEffect, useState } from 'react'
import type { SaleData } from './api/structures'
import DataTable from './components/table'
import DataForm, { type FormField } from './components/form'
import { getAllSQL, getAllNoSQL, deleteSale, updateSale, createSale, resetDatabase, createSQLSale, createNoSQLSale } from './api/SaleApi'

function App() {
  const LIMIT = 50;
const [sqlOffset, setSqlOffset] = useState(0);
const [nosqlOffset, setNosqlOffset] = useState(0);
  const [saleSQL, setSaleSQL] = useState<SaleData[]>([]);
  const [saleNoSQL, setSaleNoSQL] = useState<SaleData[]>([]);
  const [selectedSaleRow, setSelectedSaleRow] = useState<Partial<SaleData> | null>(null);

const tableSaleHeaders = [
  "Transaction ID",
  "Order ID",
  "Customer ID",
  "Customer Name",
  "Customer Age",
  "Customer Gender",
  "Customer Segment",
  "Order Date",
  "Order Time",
  "Sales Channel",
  "Store ID",
  "Store Name",
  "Country",
  "Region",
  "City",
  "Product ID",
  "Product Name",
  "Product Category",
  "Product Subcategory",
  "Quantity",
  "Unit Price",
  "Discount Percentage",
  "Sales Amount",
  "Cost Amount",
  "Profit",
  "Payment Method",
  "Order Status",
  "Shipping Method",
  "Delivery Days",
  "Return Flag",
  "Return Reason",
  "Sales Representative",
  "Promotion Code",
  "Customer Rating",
  "Inventory Level",
  "Order Year",
  "Delete",
  "Edit",
];
  const tableSaleKeys: (keyof SaleData)[] = [
  "transaction_id",
  "order_id",
  "customer_id",
  "customer_name",
  "customer_age",
  "customer_gender",
  "customer_segment",
  "order_date",
  "order_time",
  "sales_channel",
  "store_id",
  "store_name",
  "country",
  "region",
  "city",
  "product_id",
  "product_name",
  "product_category",
  "product_subcategory",
  "quantity",
  "unit_price",
  "discount_percentage",
  "sales_amount",
  "cost_amount",
  "profit",
  "payment_method",
  "order_status",
  "shipping_method",
  "delivery_days",
  "return_flag",
  "return_reason",
  "sales_representative",
  "promotion_code",
  "customer_rating",
  "inventory_level",
  "order_year",
];

const saleFields: FormField<SaleData>[] = [
  { key: 'transaction_id', label: 'Transaction ID', type: 'text' },
  { key: 'order_id', label: 'Order ID', type: 'text' },
  { key: 'customer_id', label: 'Customer ID', type: 'text' },
  { key: 'customer_name', label: 'Customer Name', type: 'text' },
  { key: 'customer_age', label: 'Customer Age', type: 'number' },
  { key: 'customer_gender', label: 'Customer Gender', type: 'text' },
  { key: 'customer_segment', label: 'Customer Segment', type: 'text' },
  { key: 'order_date', label: 'Order Date', type: 'text' },
  { key: 'order_time', label: 'Order Time', type: 'text' },
  { key: 'sales_channel', label: 'Sales Channel', type: 'text' },
  { key: 'store_id', label: 'Store ID', type: 'text' },
  { key: 'store_name', label: 'Store Name', type: 'text' },
  { key: 'country', label: 'Country', type: 'text' },
  { key: 'region', label: 'Region', type: 'text' },
  { key: 'city', label: 'City', type: 'text' },
  { key: 'product_id', label: 'Product ID', type: 'text' },
  { key: 'product_name', label: 'Product Name', type: 'text' },
  { key: 'product_category', label: 'Product Category', type: 'text' },
  { key: 'product_subcategory', label: 'Product Subcategory', type: 'text' },
  { key: 'quantity', label: 'Quantity', type: 'number' },
  { key: 'unit_price', label: 'Unit Price', type: 'number' },
  { key: 'discount_percentage', label: 'Discount Percentage', type: 'number' },
  { key: 'sales_amount', label: 'Sales Amount', type: 'number' },
  { key: 'cost_amount', label: 'Cost Amount', type: 'number' },
  { key: 'profit', label: 'Profit', type: 'number' },
  { key: 'payment_method', label: 'Payment Method', type: 'text' },
  { key: 'order_status', label: 'Order Status', type: 'text' },
  { key: 'shipping_method', label: 'Shipping Method', type: 'text' },
  { key: 'delivery_days', label: 'Delivery Days', type: 'number' },
  { key: 'return_flag', label: 'Return Flag', type: 'text' },
  { key: 'return_reason', label: 'Return Reason', type: 'text' },
  { key: 'sales_representative', label: 'Sales Representative', type: 'text' },
  { key: 'promotion_code', label: 'Promotion Code', type: 'text' },
  { key: 'customer_rating', label: 'Customer Rating', type: 'number' },
  { key: 'inventory_level', label: 'Inventory Level', type: 'number' },
  { key: 'order_year', label: 'Order Year', type: 'number' },
];
    

//   useEffect(() => {
//     Promise.all([
//         getAllSQL(),
//         getAllNoSQL()
//     ])
//     .then(([sqlData, noSqlData]) => {
//         setSaleSQL(sqlData);
//         setSaleNoSQL(noSqlData);
//     })
//     .catch(error => console.error("Error through data loading:", error));
// }, []);

useEffect(() => {
    getAllSQL(LIMIT, sqlOffset)
        .then(setSaleSQL)
        .catch(error => console.error("Error loading SQL data:", error));
}, [sqlOffset]);

useEffect(() => {
    getAllNoSQL(LIMIT, nosqlOffset)
        .then(setSaleNoSQL)
        .catch(error => console.error("Error loading NoSQL data:", error));
}, [nosqlOffset]);

const handleDelete = async (rowToDelete: SaleData) => {
    try {
        await deleteSale(rowToDelete.id);
        setSaleSQL(prev => prev.filter(sale => sale.id !== rowToDelete.id));
        setSaleNoSQL(prev => prev.filter(sale => sale.id !== rowToDelete.id));
    } catch (error) {
        console.error("Delete sale error:", error);
    }
  };

  const handleSaleEdit = (rowToEdit: SaleData) => {
    setSelectedSaleRow(rowToEdit);
  };

  const handleResetDatabases = async () => {
    try {
        setSqlOffset(0);
        setNosqlOffset(0);
        const [sqlData, noSqlData] = await Promise.all([
            getAllSQL(LIMIT, 0),
            getAllNoSQL(LIMIT, 0)
        ]);
        setSaleSQL(sqlData);
        setSaleNoSQL(noSqlData);
    } catch (error) {
        console.error("Error resetting databases:", error);
    }
    Promise.all([
            getAllSQL(),
            getAllNoSQL()
        ])
        .then(([sqlData, noSqlData]) => {
            setSaleSQL(sqlData);
            setSaleNoSQL(noSqlData);
        })
        .catch(error => console.error("Error through data loading:", error));  
    }

  const handleFormSubmit = async (formData: any) => {
        try {
            if (formData.id) {
                await updateSale(formData as SaleData);
                setSaleSQL(prev => prev.map(sale => sale.id === formData.id ? { ...sale, ...formData } as SaleData : sale));
                setSaleNoSQL(prev => prev.map(sale => sale.id === formData.id ? { ...sale, ...formData } as SaleData : sale));
            } else {
                const response = await createSale(formData as SaleData);
                
                setSaleSQL(prev => [...prev, response as SaleData]);
                setSaleNoSQL(prev => [...prev, response as SaleData]);
            }
            setSelectedSaleRow(null);
        }
        catch (error) {
            console.error("Error create row:", error);
        }
  };

  const handleSubmitSQL = async (formData: any, db: 'SQL' | 'NoSQL') => {
    try {
        if (db === 'SQL') {
            const response = await createSQLSale(formData);
            setSaleSQL(prev => [...prev, response]);
        } else {
            const response = await createNoSQLSale(formData);
            setSaleNoSQL(prev => [...prev, response]);
        }
    } catch (error) {
        console.error("Adding sale error:", error);
    }
  };


  return (
    <div>
        <div className="container p-4 p-md-5">
            <h1 className="fs-3 fw-bold mb-4">List of SQL data</h1>
            <button className="btn btn-primary mb-3" onClick={handleResetDatabases}>Reset databases</button>
            <DataTable 
                headers={tableSaleHeaders} 
                dataKeys={tableSaleKeys} 
                data={saleSQL} 
                onDelete={handleDelete}
                onEdit={handleSaleEdit}
                onPrev={() => setSqlOffset((prev) => Math.max(0, prev - LIMIT))}
                onNext={() => setSqlOffset((prev) => prev + LIMIT)}
                disablePrev={sqlOffset === 0}
                disableNext={saleSQL.length < LIMIT}
                currentPage={sqlOffset / LIMIT + 1}
            />
            <h1 className="fs-3 fw-bold mb-4">List of NoSQL data</h1>
            
            <DataTable 
                headers={tableSaleHeaders} 
                dataKeys={tableSaleKeys} 
                data={saleNoSQL} 
                onDelete={handleDelete}
                onEdit={handleSaleEdit}
                onPrev={() => setNosqlOffset((prev) => Math.max(0, prev - LIMIT))}
                onNext={() => setNosqlOffset((prev) => prev + LIMIT)}
                disablePrev={nosqlOffset === 0}
                disableNext={saleNoSQL.length < LIMIT}
                currentPage={nosqlOffset / LIMIT + 1}
            />
            <div className="row mt-5">
                <div className="col-md-6">
                    <DataForm 
                        fields={saleFields}
                        onSubmit={(data) => handleFormSubmit(data)}
                        onSubmitSQL={(data) => handleSubmitSQL(data, 'SQL')}
                        onSubmitNoSQL={(data) => handleSubmitSQL(data, 'NoSQL')}
                    />
                </div>
                <div className="col-md-6">
                {selectedSaleRow ? (
                        <DataForm 
                            fields={saleFields}
                            initialData={selectedSaleRow as SaleData} 
                            onSubmit={(data) => handleFormSubmit(data)}
                        />
                    ) : (
                        <div className="alert alert-secondary mt-4 text-center">
                            Select a row in the table to edit it.
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  )
}

export default App
