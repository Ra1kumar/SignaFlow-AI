'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'

export default function AnalysisPage() {
  const [contract, setContract] = useState(null)
  const [loading, setLoading] = useState(true)
  const params = useParams()
  const router = useRouter()

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const response = await fetch(`http://localhost:8000/contracts/${params.id}`)
        const data = await response.json()
        setContract(data)
      } catch (error) {
        console.error('Failed to fetch analysis:', error)
        // Mock data for demo
        setContract({
          id: params.id,
          clauses: [
            { name: 'Termination', text: 'This agreement may be terminated by either party with 30 days notice.' },
            { name: 'Payment', text: 'Payment terms are net 30 days from invoice date.' },
            { name: 'Liability', text: 'Liability is limited to the amount paid under this agreement.' }
          ],
          risk_level: 'Medium',
          explanation: 'This contract has some potentially concerning clauses that should be reviewed.',
          signers: [
            { name: 'John Doe', status: 'Pending' },
            { name: 'Jane Smith', status: 'Signed' }
          ]
        })
      } finally {
        setLoading(false)
      }
    }

    fetchAnalysis()
  }, [params.id])

  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Analyzing contract...</p>
        </div>
      </div>
    )
  }

  if (!contract) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Contract not found.</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Contract Analysis</h1>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Risk Assessment</h2>
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(contract.risk_level)}`}>
                {contract.risk_level} Risk
              </span>
            </div>
            <p className="mt-2 text-gray-700">{contract.explanation}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Key Clauses</h2>
            <div className="space-y-4">
              {contract.clauses.map((clause, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-medium text-gray-800 mb-2">{clause.name}</h3>
                  <p className="text-gray-600">{clause.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Signature Workflow</h2>
            <div className="space-y-2">
              {contract.signers.map((signer, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <span className="font-medium">{signer.name}</span>
                  <span className={`px-2 py-1 rounded text-sm ${
                    signer.status === 'Signed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {signer.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              View Dashboard
            </button>
            <button
              onClick={() => router.push('/upload')}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Upload Another
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
