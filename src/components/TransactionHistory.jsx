import React, { useState, useMemo } from 'react'
import { MoreHorizontal } from 'lucide-react'

const TransactionHistory = () => {
  // 模拟交易数据 - 根据原始HTML的结构
  const mockTransactions = [
    {
      id: 1,
      symbol: 'AAPL-APPLE',
      labels: ['₿', 'Ξ', '+2'],
      volume: 1,
      volumeSwapped: '$1101.64',
      pnl: '$168.55',
      roi: '+5.00%',
      investmentUseRate: '1.87',
      exposureTokenCount: 5,
      transactionTime: '20251215',
      rating: 'Medium'
    },
    {
      id: 2,
      symbol: 'MSFT-MICROSOFT',
      labels: ['₿', 'Ξ'],
      volume: 2,
      volumeSwapped: '$2203.28',
      pnl: '-$84.27',
      roi: '-2.00%',
      investmentUseRate: '1.92',
      exposureTokenCount: 3,
      transactionTime: '20251214',
      rating: 'High'
    },
    {
      id: 3,
      symbol: 'GOOGL-GOOGLE',
      labels: ['₿'],
      volume: 1,
      volumeSwapped: '$1652.46',
      pnl: '$252.89',
      roi: '+8.00%',
      investmentUseRate: '1.75',
      exposureTokenCount: 2,
      transactionTime: '20251213',
      rating: 'Medium'
    },
    {
      id: 4,
      symbol: 'AMZN-AMAZON',
      labels: ['₿', 'Ξ', '+1'],
      volume: 3,
      volumeSwapped: '$3304.92',
      pnl: '-$126.41',
      roi: '-3.00%',
      investmentUseRate: '2.10',
      exposureTokenCount: 4,
      transactionTime: '20251212',
      rating: 'Low'
    },
    {
      id: 5,
      symbol: 'TSLA-TESLA',
      labels: ['₿', '+3'],
      volume: 2,
      volumeSwapped: '$2754.10',
      pnl: '$421.33',
      roi: '+12.00%',
      investmentUseRate: '1.60',
      exposureTokenCount: 6,
      transactionTime: '20251211',
      rating: 'High'
    },
    {
      id: 6,
      symbol: 'NVDA-NVIDIA',
      labels: ['₿', 'Ξ', '+2'],
      volume: 1,
      volumeSwapped: '$1377.05',
      pnl: '-$68.85',
      roi: '-4.00%',
      investmentUseRate: '1.95',
      exposureTokenCount: 3,
      transactionTime: '20251210',
      rating: 'Medium'
    },
    {
      id: 7,
      symbol: 'META-META',
      labels: ['₿'],
      volume: 2,
      volumeSwapped: '$2203.28',
      pnl: '$336.55',
      roi: '+9.00%',
      investmentUseRate: '1.70',
      exposureTokenCount: 5,
      transactionTime: '20251209',
      rating: 'High'
    },
    {
      id: 8,
      symbol: 'NFLX-NETFLIX',
      labels: ['₿', 'Ξ', '+1'],
      volume: 1,
      volumeSwapped: '$1101.64',
      pnl: '-$44.07',
      roi: '-2.50%',
      investmentUseRate: '1.88',
      exposureTokenCount: 2,
      transactionTime: '20251208',
      rating: 'Low'
    },
    {
      id: 9,
      symbol: 'DIS-DISNEY',
      labels: ['₿', '+2'],
      volume: 3,
      volumeSwapped: '$3304.92',
      pnl: '$589.78',
      roi: '+15.00%',
      investmentUseRate: '1.55',
      exposureTokenCount: 7,
      transactionTime: '20251207',
      rating: 'High'
    },
    {
      id: 10,
      symbol: 'INTC-INTEL',
      labels: ['₿', 'Ξ'],
      volume: 1,
      volumeSwapped: '$1101.64',
      pnl: '-$22.03',
      roi: '-1.00%',
      investmentUseRate: '1.90',
      exposureTokenCount: 3,
      transactionTime: '20251206',
      rating: 'Medium'
    }
  ]

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)

  // 排序状态
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

  // 排序处理函数
  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
    setCurrentPage(1) // 排序后回到第一页
  }

  // 渲染排序图标
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <span className="text-slate-500">↕</span>
    }
    return sortConfig.direction === 'asc' ? 
      <span className="text-slate-300">↑</span> : 
      <span className="text-slate-300">↓</span>
  }

  // 排序和分页处理
  const sortedTransactions = useMemo(() => {
    let sortableItems = [...mockTransactions]
    
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1
        }
        return 0
      })
    }
    
    return sortableItems
  }, [mockTransactions, sortConfig])

  // 分页计算
  const totalItems = sortedTransactions.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = sortedTransactions.slice(startIndex, startIndex + itemsPerPage)

  // 分页按钮处理
  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(parseInt(value))
    setCurrentPage(1)
  }

  // 获取P&L颜色
  const getPnlColor = (pnl) => {
    return pnl.startsWith('-') ? 'text-red-400' : 'text-green-400'
  }

  // 获取评级颜色
  const getRatingColor = (rating) => {
    return rating === 'High' ? 'text-green-400' : 
           rating === 'Medium' ? 'text-yellow-400' : 'text-red-400'
  }

  return (
    <div className="">
      <div className="flex mb-4 items-center justify-between">
        <h3 className="text-sm font-medium text-white mr-2 ml-6">Transation History</h3>
      </div>

      <div className="rounded-xl border border-white/5 bg-[#050A14]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="">
              <tr className="text-[10px] uppercase text-slate-500 tracking-wider border-white/5 border-b">
                <th className="font-medium pt-4 pr-4 pb-4 pl-6">Symbol</th>
                <th className="font-medium pt-4 pr-4 pb-4 pl-4">Labels</th>
                <th className="font-medium text-right pt-4 pr-4 pb-4 pl-4">Volumn</th>
                <th className="font-medium text-right pt-4 pr-4 pb-4 pl-4">Volume swapped</th>
                <th className="py-4 px-4 font-medium text-right">P&amp;L</th>
                <th className="py-4 px-4 font-medium text-right">ROI</th>
                <th className="font-medium text-right pt-4 pr-4 pb-4 pl-4">Investment use rate</th>
                <th className="font-medium text-right pt-4 pr-4 pb-4 pl-4">Exposure token count</th>
                <th className="font-medium pt-4 pr-4 pb-4 pl-4">Transaction Time</th>
                <th className="font-medium pt-4 pr-4 pb-4 pl-4" style={{}}>Rating</th>
                <th className="py-4 px-4 font-medium text-center w-16">
                  <span className="sr-only">Add</span>
                </th>
              </tr>
            </thead>
            <tbody className="text-xs font-light text-slate-300 divide-y divide-white/5">
              {currentItems.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="text-blue-400 font-mono pt-3 pr-4 pb-3 pl-6">{transaction.symbol}</td>
                  <td className="pt-3 pr-4 pb-3 pl-4">
                    <div className="flex -space-x-1">
                      {transaction.labels.map((label, index) => (
                        <div 
                          key={index}
                          className={`w-5 h-5 rounded-full border border-[#050A14] flex items-center justify-center text-[8px] text-white ${
                            label === '₿' ? 'bg-orange-500' :
                            label === 'Ξ' ? 'bg-blue-500' :
                            'bg-slate-700'
                          }`}
                        >
                          {label}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">{transaction.volume}</td>
                  <td className="py-3 px-4 text-right">{transaction.volumeSwapped}</td>
                  <td className={`py-3 px-4 text-right ${getPnlColor(transaction.pnl)}`}>
                    {transaction.pnl}
                  </td>
                  <td className={`py-3 px-4 text-right ${getPnlColor(transaction.roi)}`}>
                    {transaction.roi}
                  </td>
                  <td className="text-right pt-3 pr-4 pb-3 pl-4">{transaction.investmentUseRate}</td>
                  <td className="py-3 px-4 text-right">{transaction.exposureTokenCount}</td>
                  <td className="text-slate-400 pt-3 pr-4 pb-3 pl-4">{transaction.transactionTime}</td>
                  <td className={`py-3 px-4 ${getRatingColor(transaction.rating)}`}>
                    {transaction.rating}
                  </td>
                  <td className="text-center pt-3 pr-4 pb-3 pl-4">
                    <MoreHorizontal className="w-3.5 h-3.5 text-slate-500 cursor-pointer hover:text-slate-300 transition-colors" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 分页控制 */}
        <div className="flex items-center justify-between border-t border-white/5 px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="text-[11px] text-slate-500 font-medium">
              Showing <span className="text-slate-300">{startIndex + 1}-{Math.min(startIndex + itemsPerPage, totalItems)}</span> of <span className="text-slate-300">{totalItems}</span>
            </div>
            <select 
              value={itemsPerPage}
              onChange={(e) => handleItemsPerPageChange(e.target.value)}
              className="bg-[#0A1429] border border-white/10 rounded px-2 py-1 text-[11px] text-white font-medium"
            >
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center justify-center w-7 h-7 rounded-md text-slate-500 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left">
                <path d="m15 18-6-6 6-6"></path>
              </svg>
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-7 h-7 flex items-center justify-center rounded-md text-[10px] font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                      : 'text-slate-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center w-7 h-7 rounded-md text-slate-500 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right">
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TransactionHistory