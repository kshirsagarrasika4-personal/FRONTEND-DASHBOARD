import { useEffect, useState, useMemo } from "react"
import debounce from "lodash.debounce"
import { get } from "../api/client"


const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState([])
  const [sortKey, setSortKey] = useState("market_cap")
  const [sortOrder, setSortOrder] = useState("desc")
  const [searchTerm, setSearchTerm] = useState("")
  const [inputValue, setInputValue] = useState("")

  const getDashboardData = async () => {
    try {
      const response = await get("/coins/markets?vs_currency=usd")
      setDashboardData(response || [])
    } catch (err) {
      console.error("Error fetching data", err)
    }
  }

  useEffect(() => {
    getDashboardData()
  }, [])


  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value.toLowerCase())
      }, 400),
    []
  )

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    debouncedSearch(value)
  }

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortOrder("asc")
    }
  }

  const filteredData = dashboardData
    .filter(item => item.name.toLowerCase().includes(searchTerm))
    .sort((a, b) => {
      const x = a[sortKey]
      const y = b[sortKey]
      if (x < y) return sortOrder === "asc" ? -1 : 1
      if (x > y) return sortOrder === "asc" ? 1 : -1
      return 0
    })

  const renderSortIcon = (key: string) => {
    if (sortKey !== key) return "↕"
    return sortOrder === "asc" ? "↑" : "↓"
  }

  return (
    <div className="p-6">
<div className="flex flex-wrap items-center gap-4 bg-yellow-100 pb-10 border-b border-gray-200">
        <input
          type="text"
          placeholder="Search by name..."
          value={inputValue}
          onChange={handleSearch}
          className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 "
        />

        Filter By : <select
          value={sortKey}
          onChange={e => setSortKey(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="market_cap">Market Cap</option>
          <option value="current_price">Price</option>
          <option value="total_volume">Volume</option>
        </select>
      </div>

     <div className="overflow-x-auto bg-white rounded-md border border-gray-300">
  <table className="min-w-full text-sm border border-gray-300 border-collapse">
    <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
      <tr>
        <th onClick={() => handleSort("name")} className="py-3 px-4 text-left font-medium cursor-pointer border border-gray-300">
          <div className="flex items-center gap-1">
            Name <span className="text-xs">{renderSortIcon("name")}</span>
          </div>
        </th>
        <th onClick={() => handleSort("symbol")} className="py-3 px-4 text-left font-medium cursor-pointer border border-gray-300">
          <div className="flex items-center gap-1">
            Symbol <span className="text-xs">{renderSortIcon("symbol")}</span>
          </div>
        </th>
        <th onClick={() => handleSort("current_price")} className="py-3 px-4 text-left font-medium cursor-pointer border border-gray-300">
          <div className="flex items-center gap-1">
            Price <span className="text-xs">{renderSortIcon("current_price")}</span>
          </div>
        </th>
        <th onClick={() => handleSort("market_cap")} className="py-3 px-4 text-left font-medium cursor-pointer border border-gray-300">
          <div className="flex items-center gap-1">
            Market Cap <span className="text-xs">{renderSortIcon("market_cap")}</span>
          </div>
        </th>
        <th onClick={() => handleSort("total_volume")} className="py-3 px-4 text-left font-medium cursor-pointer border border-gray-300">
          <div className="flex items-center gap-1">
            Volume <span className="text-xs">{renderSortIcon("total_volume")}</span>
          </div>
        </th>
      </tr>
    </thead>

    <tbody>
      {filteredData.map((coin: any, index: number) => (
        <tr key={coin.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50 hover:bg-gray-100"}>
          <td className="py-3 px-4 border border-gray-300">{coin.name}</td>
          <td className="py-3 px-4 border border-gray-300 uppercase">{coin.symbol}</td>
          <td className="py-3 px-4 border border-gray-300">${coin.current_price.toLocaleString()}</td>
          <td className="py-3 px-4 border border-gray-300">${coin.market_cap.toLocaleString()}</td>
          <td className="py-3 px-4 border border-gray-300">${coin.total_volume.toLocaleString()}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
  )
}

export default Dashboard
