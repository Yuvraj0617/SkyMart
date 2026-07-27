import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import Axios from 'axios'

const ProductContext = createContext()

const emptyProductData = { products: [], total: 0, skip: 0, limit: 0 }

function readProductCache() {
    try {
        return JSON.parse(localStorage.getItem("skymartProducts")) || emptyProductData
    } catch {
        return emptyProductData
    }
}

const ProductProvider = ({ children }) => {
    const [data, setData] = useState(readProductCache)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const getProducts = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await Axios.get("https://dummyjson.com/products?limit=90")
            setData(response.data)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        localStorage.setItem("skymartProducts", JSON.stringify(data))
    }, [data])

    useEffect(() => {
        getProducts()
    }, [getProducts])

    const value = useMemo(() => {
        return {
            data,
            products: data.products || [],
            loading,
            error,
            getProducts,
        }
    }, [data, error, getProducts, loading])

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}

export { ProductContext, ProductProvider }
