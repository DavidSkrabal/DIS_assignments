import pandas as pd
import databaseSQL
import databaseMongo
import numpy as np

def clear_databases():
    """Clears both SQL and NoSQL databases."""

    # SQL
    try:
        databaseSQL.db_clear()
    except Exception as e:
        print(f"Error while clearing SQL: {e}")

    # NoSQL
    try:
        databaseMongo.db_clear()
        print("NoSQL database was cleared successfully.")
    except Exception as e:
        print(f"Error while clearing NoSQL: {e}")

def seed_data():

    clear_databases()
    databaseSQL.db_init()

    df = pd.read_csv('data/Sales_transactions_2022_2025.csv')
    df = df.astype(object).where(pd.notnull(df), None)  # Replace NaN with None for SQL insertion
    df.columns = df.columns.str.lower()

    n = len(df) // 3
    sql_only_df = df.iloc[:n]
    nosql_only_df = df.iloc[n:2*n]
    shared_df = df.iloc[2*n:]

    databaseSQL.insert_many_data(shared_df.to_dict(orient='records'))
    shared_df = databaseSQL.get_all_data()
    databaseSQL.insert_many_data(sql_only_df.to_dict(orient='records'))
    print("SQL data inserted successfully.")

    nosql_only_df = nosql_only_df.to_dict(orient='records')
    for i, row in enumerate(nosql_only_df, start=1000000):  # Start IDs for NoSQL data from 100000
        row['id'] = i
    nosql_data = nosql_only_df + shared_df
    databaseMongo.insert_many_data(nosql_data)
    print("NoSQL data inserted successfully.")