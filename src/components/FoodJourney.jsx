import React, { useState } from 'react'
import { 
  Leaf, 
  Truck, 
  Store, 
  Utensils, 
  QrCode, 
  Hash,
  CheckCircle,
  Clock,
  MapPin,
  Thermometer,
  X,
  Camera,
  Search,
  Copy,
  ExternalLink
} from 'lucide-react'

const FoodJourney = () => {
  const [hoveredStep, setHoveredStep] = useState(null)
  const [showQRModal, setShowQRModal] = useState(false)
  const [showHashModal, setShowHashModal] = useState(false)
  const [hashInput, setHashInput] = useState('')
  const [verificationResult, setVerificationResult] = useState(null)
  const [isVerifying, setIsVerifying] = useState(false)

  const journeySteps = [
    {
      id: 1,
      title: "🌱 Farm",
      subtitle: "Organic Tomato Harvest",
      location: "Nashik, Maharashtra",
      description: "Fresh organic tomatoes harvested from certified organic farms in Nashik, known for their rich flavor and quality.",
      timestamp: "2024-01-15 06:30 AM",
      temperature: "22°C",
      blockchainHash: "0x8f4e2a1b3c9d7e6f5a2b8c4d9e1f7a3b6c8d2e5f9a1b4c7d0e3f6a9b2c5d8e1f4",
      qrCode: "FARM-TOMATO-001-20240115",
      icon: Leaf,
      color: "bg-green-500",
      borderColor: "border-green-500",
      bgColor: "bg-green-50 dark:bg-green-900/20"
    },
    {
      id: 2,
      title: "🚚 Distributor",
      subtitle: "Cold Storage Transport",
      location: "Mumbai Distribution Center",
      description: "Carefully transported in temperature-controlled containers to maintain freshness and quality standards.",
      timestamp: "2024-01-15 02:15 PM",
      temperature: "4°C",
      blockchainHash: "0x7e3d1c2a8b6f4e9d2c5a1f8b3e6d9c2f5a8b1e4d7c0f3a6b9d2e5f8c1b4d7e0a3",
      qrCode: "DIST-TOMATO-001-20240115",
      icon: Truck,
      color: "bg-blue-500",
      borderColor: "border-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
      id: 3,
      title: "🏪 Restaurant",
      subtitle: "Kitchen Storage & Preparation",
      location: "TasteQuest Kitchen",
      description: "Received and stored in our climate-controlled kitchen, prepared fresh for your dining experience.",
      timestamp: "2024-01-16 08:00 AM",
      temperature: "6°C",
      blockchainHash: "0x6d2c0b1a7e5d3c8b1e4f7a2d5c8e1b4f7a0d3c6e9b2f5a8c1d4e7f0a3b6c9d2e5",
      qrCode: "REST-TOMATO-001-20240116",
      icon: Store,
      color: "bg-purple-500",
      borderColor: "border-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      id: 4,
      title: "🍽️ Customer",
      subtitle: "Served Fresh in Your Dish",
      location: "Your Table",
      description: "Freshly prepared and served to you, ensuring the highest quality and traceability from farm to fork.",
      timestamp: "2024-01-16 12:30 PM",
      temperature: "65°C",
      blockchainHash: "0x5c1b0a9d6f4e2c7a0d3f6b9e2c5f8a1d4e7b0c3f6a9d2e5f8c1b4d7e0a3b6c9d2",
      qrCode: "CUST-TOMATO-001-20240116",
      icon: Utensils,
      color: "bg-orange-500",
      borderColor: "border-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-900/20"
    }
  ]

  const handleQRScan = () => {
    setShowQRModal(true)
  }

  const handleHashVerification = () => {
    setShowHashModal(true)
  }

  const verifyHash = async () => {
    setIsVerifying(true)
    setVerificationResult(null)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Check if input matches any of our journey steps (both hash and QR code)
    const matchedStep = journeySteps.find(step => 
      step.blockchainHash.toLowerCase() === hashInput.toLowerCase() ||
      step.qrCode.toLowerCase() === hashInput.toLowerCase()
    )
    
    if (matchedStep) {
      const isQRCode = matchedStep.qrCode.toLowerCase() === hashInput.toLowerCase()
      setVerificationResult({
        success: true,
        step: matchedStep,
        message: `✅ ${isQRCode ? 'QR Code' : 'Hash'} verified! This corresponds to: ${matchedStep.title} - ${matchedStep.subtitle}`
      })
    } else {
      setVerificationResult({
        success: false,
        message: "❌ Code/Hash not found in our blockchain. Please check the input or contact support."
      })
    }
    
    setIsVerifying(false)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  const sampleQRCode = "FARM-TOMATO-001-20240115"

  return (
    <section id="food-journey" className="py-20 bg-gradient-to-br from-green-50 to-blue-50 dark:from-secondary-900 dark:to-secondary-800">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-secondary-900 dark:text-white mb-6">
            Food Journey
          </h2>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
            Experience complete transparency in our supply chain. Every ingredient is tracked using blockchain technology, 
            ensuring authenticity and quality from farm to your table.
          </p>
          <div className="mt-8 flex items-center justify-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400">
            <div className="flex items-center space-x-2">
              <Hash size={16} />
              <span>Blockchain Verified</span>
            </div>
            <div className="flex items-center space-x-2">
              <QrCode size={16} />
              <span>QR Code Traceable</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={16} />
              <span>100% Authentic</span>
            </div>
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-green-500 via-blue-500 to-orange-500 h-full hidden lg:block"></div>
          
          <div className="space-y-12">
            {journeySteps.map((step, index) => {
              const IconComponent = step.icon
              const isEven = index % 2 === 0
              
              return (
                <div
                  key={step.id}
                  className={`relative flex items-center ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col lg:space-x-8 space-y-6 lg:space-y-0`}
                  onMouseEnter={() => setHoveredStep(step.id)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  {/* Timeline Node */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center shadow-lg transform transition-all duration-300 ${
                      hoveredStep === step.id ? 'scale-110' : 'scale-100'
                    }`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    {/* Connection line for mobile */}
                    {index < journeySteps.length - 1 && (
                      <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-green-500 to-orange-500 h-12 top-16"></div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 max-w-lg ${isEven ? 'lg:text-left' : 'lg:text-right'} text-center lg:text-left`}>
                    <div className={`p-6 rounded-2xl shadow-lg border-2 transition-all duration-300 ${
                      hoveredStep === step.id 
                        ? `${step.borderColor} shadow-xl transform -translate-y-1` 
                        : 'border-gray-200 dark:border-secondary-700'
                    } ${step.bgColor} dark:bg-secondary-800/50`}>
                      
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-2xl font-bold text-secondary-900 dark:text-white">
                          {step.title}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm text-secondary-500 dark:text-secondary-400">
                          <Clock size={14} />
                          <span>{step.timestamp}</span>
                        </div>
                      </div>

                      {/* Subtitle and Location */}
                      <div className="mb-4">
                        <h4 className="text-lg font-semibold text-secondary-800 dark:text-secondary-200 mb-2">
                          {step.subtitle}
                        </h4>
                        <div className="flex items-center space-x-2 text-secondary-600 dark:text-secondary-400">
                          <MapPin size={14} />
                          <span>{step.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                        {step.description}
                      </p>

                      {/* Temperature */}
                      <div className="flex items-center space-x-2 text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                        <Thermometer size={14} />
                        <span>Temperature: {step.temperature}</span>
                      </div>

                      {/* Blockchain Info (shown on hover) */}
                      {hoveredStep === step.id && (
                        <div className="mt-4 p-4 bg-white dark:bg-secondary-700 rounded-lg border border-gray-200 dark:border-secondary-600">
                          <div className="space-y-3">
                            <div>
                              <div className="flex items-center space-x-2 text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                                <Hash size={14} />
                                <span>Blockchain Hash</span>
                                <button 
                                  onClick={() => copyToClipboard(step.blockchainHash)}
                                  className="text-primary-500 hover:text-primary-600"
                                >
                                  <Copy size={12} />
                                </button>
                              </div>
                              <div className="text-xs font-mono text-secondary-600 dark:text-secondary-400 break-all">
                                {step.blockchainHash}
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2 text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                                <QrCode size={14} />
                                <span>QR Code</span>
                                <button 
                                  onClick={() => copyToClipboard(step.qrCode)}
                                  className="text-primary-500 hover:text-primary-600"
                                >
                                  <Copy size={12} />
                                </button>
                              </div>
                              <div className="text-xs font-mono text-secondary-600 dark:text-secondary-400">
                                {step.qrCode}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white dark:bg-secondary-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-secondary-700">
            <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Verify Your Food's Journey
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6">
              Scan the QR code on your table or enter the blockchain hash to verify the authenticity 
              and trace the complete journey of your ingredients.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={handleQRScan}
                className="px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors duration-300 flex items-center space-x-2"
              >
                <QrCode size={20} />
                <span>Scan QR Code</span>
              </button>
              <button 
                onClick={handleHashVerification}
                className="px-6 py-3 border-2 border-primary-500 text-primary-500 dark:text-primary-400 rounded-lg font-medium hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300 flex items-center space-x-2"
              >
                <Hash size={20} />
                <span>Enter Hash</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Scanner Modal */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-secondary-800 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white">
                QR Code Scanner
              </h3>
              <button 
                onClick={() => setShowQRModal(false)}
                className="text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="text-center space-y-4">
              <div className="bg-gray-100 dark:bg-secondary-700 rounded-lg p-8">
                <Camera className="w-16 h-16 text-secondary-400 mx-auto mb-4" />
                <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                  Camera access required for QR scanning
                </p>
                <div className="bg-white dark:bg-secondary-600 rounded-lg p-4 border-2 border-dashed border-secondary-300 dark:border-secondary-500">
                  <p className="text-sm text-secondary-500 dark:text-secondary-400">
                    Scan area
                  </p>
                </div>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg p-4">
                <p className="text-sm text-green-700 dark:text-green-300">
                  <strong>Demo:</strong> Try scanning this QR code: <code className="bg-white dark:bg-secondary-700 px-2 py-1 rounded">{sampleQRCode}</code>
                </p>
              </div>
              
              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowQRModal(false)}
                  className="flex-1 px-4 py-2 bg-secondary-200 dark:bg-secondary-600 text-secondary-700 dark:text-secondary-300 rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-500 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setShowQRModal(false)
                    // Simulate successful scan
                    setHashInput(sampleQRCode)
                    setShowHashModal(true)
                  }}
                  className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Demo Scan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hash Verification Modal */}
      {showHashModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-secondary-800 rounded-2xl p-6 max-w-lg w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white">
                Blockchain Hash Verification
              </h3>
              <button 
                onClick={() => {
                  setShowHashModal(false)
                  setHashInput('')
                  setVerificationResult(null)
                }}
                className="text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
                             <div>
                 <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                   Enter QR Code or Blockchain Hash
                 </label>
                 <div className="flex space-x-2">
                   <input
                     type="text"
                     value={hashInput}
                     onChange={(e) => setHashInput(e.target.value)}
                     placeholder="FARM-TOMATO-001-20240115 or 0x8f4e2a1b3c9d7e6f5a2b8c4d9e1f7a3b6c8d2e5f9a1b4c7d0e3f6a9b2c5d8e1f4"
                     className="flex-1 px-4 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   />
                  <button 
                    onClick={verifyHash}
                    disabled={isVerifying || !hashInput.trim()}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:bg-secondary-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                  >
                    {isVerifying ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <Search size={16} />
                        <span>Verify</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {verificationResult && (
                <div className={`p-4 rounded-lg border ${
                  verificationResult.success 
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' 
                    : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'
                }`}>
                  <p className={`text-sm ${
                    verificationResult.success 
                      ? 'text-green-700 dark:text-green-300' 
                      : 'text-red-700 dark:text-red-300'
                  }`}>
                    {verificationResult.message}
                  </p>
                  {verificationResult.success && verificationResult.step && (
                    <div className="mt-3 p-3 bg-white dark:bg-secondary-700 rounded-lg">
                      <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
                        Journey Details:
                      </h4>
                      <div className="text-sm text-secondary-600 dark:text-secondary-300 space-y-1">
                        <p><strong>Stage:</strong> {verificationResult.step.title}</p>
                        <p><strong>Location:</strong> {verificationResult.step.location}</p>
                        <p><strong>Timestamp:</strong> {verificationResult.step.timestamp}</p>
                        <p><strong>Temperature:</strong> {verificationResult.step.temperature}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

                             <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                 <p className="text-sm text-blue-700 dark:text-blue-300">
                   <strong>Demo Codes:</strong> Try these sample QR codes and hashes:
                 </p>
                 <div className="mt-2 space-y-1">
                   {journeySteps.map((step, index) => (
                     <div key={step.id} className="space-y-1">
                       <button
                         onClick={() => setHashInput(step.qrCode)}
                         className="block w-full text-left text-xs font-mono text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
                       >
                         {step.title} QR: {step.qrCode}
                       </button>
                       <button
                         onClick={() => setHashInput(step.blockchainHash)}
                         className="block w-full text-left text-xs font-mono text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-200 truncate"
                       >
                         {step.title} Hash: {step.blockchainHash.substring(0, 20)}...
                       </button>
                     </div>
                   ))}
                 </div>
               </div>

              <div className="flex space-x-3">
                <button 
                  onClick={() => {
                    setShowHashModal(false)
                    setHashInput('')
                    setVerificationResult(null)
                  }}
                  className="flex-1 px-4 py-2 bg-secondary-200 dark:bg-secondary-600 text-secondary-700 dark:text-secondary-300 rounded-lg hover:bg-secondary-300 dark:hover:bg-secondary-500 transition-colors"
                >
                  Close
                </button>
                <button 
                  onClick={() => window.open('https://etherscan.io', '_blank')}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <ExternalLink size={16} />
                  <span>View on Blockchain</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default FoodJourney
