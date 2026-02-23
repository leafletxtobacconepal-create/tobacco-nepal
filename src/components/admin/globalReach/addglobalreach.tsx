"use client"
import { useState, useCallback } from "react"
import type React from "react"

import { Loader2, Plus, X, Globe, Users, TrendingUp } from "lucide-react"
import { GlobalReach } from "@/app/types"


interface AddGlobalReachProps {
  onSubmit: (globalReach: GlobalReach) => Promise<void>
  onClose: () => void
  isLoading: boolean
}

export default function AddGlobalReach({ onSubmit, onClose, isLoading }: AddGlobalReachProps) {
  const [formData, setFormData] = useState<GlobalReach>({
    _id: "",
    countriesServed: 0,
    continents: 0,
    yearsOfExport: 0,
    globalPartnerships: 0,
  })
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({})

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: Number(value),
    }))
    setFieldErrors((prev) => ({ ...prev, [name]: "" }))
  }, [])

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {}
    if (formData.countriesServed < 0) {
      errors.countriesServed = "Countries served cannot be negative."
    }
    if (formData.continents < 0 || formData.continents > 7) {
      errors.continents = "Continents must be between 0 and 7."
    }
    if (formData.yearsOfExport < 0) {
      errors.yearsOfExport = "Years of export cannot be negative."
    }
    if (formData.globalPartnerships < 0) {
      errors.globalPartnerships = "Global partnerships cannot be negative."
    }
    return errors
  }, [formData])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      const errors = validateForm()
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors)
        return
      }
      setError(null)
      try {
        await onSubmit({ ...formData, _id: `temp-${Date.now()}` })
        setFormData({
          _id: "",
          countriesServed: 0,
          continents: 0,
          yearsOfExport: 0,
          globalPartnerships: 0,
        })
        onClose()
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to create global reach statistics.")
      }
    },
    [formData, onSubmit, onClose, validateForm],
  )

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Add Global Reach Statistics
          </h2>
          <p className="text-gray-600 mt-2">Record your international presence and partnerships</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center">
            <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Globe className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Geographic Reach</h3>
            </div>

            <div>
              <label htmlFor="countriesServed" className="block text-sm font-semibold text-gray-700 mb-3">
                Countries Served *
              </label>
              <input
                id="countriesServed"
                name="countriesServed"
                type="number"
                min="0"
                value={formData.countriesServed}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter number of countries"
                required
              />
              {fieldErrors.countriesServed && (
                <p className="text-red-600 text-sm mt-2">{fieldErrors.countriesServed}</p>
              )}
            </div>

            <div>
              <label htmlFor="continents" className="block text-sm font-semibold text-gray-700 mb-3">
                Continents *
              </label>
              <input
                id="continents"
                name="continents"
                type="number"
                min="0"
                max="7"
                value={formData.continents}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter number of continents"
                required
              />
              {fieldErrors.continents && <p className="text-red-600 text-sm mt-2">{fieldErrors.continents}</p>}
              <p className="text-sm text-gray-500 mt-2">Maximum 7 continents</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-green-100 rounded-xl">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Business Metrics</h3>
            </div>

            <div>
              <label htmlFor="yearsOfExport" className="block text-sm font-semibold text-gray-700 mb-3">
                Years of Export *
              </label>
              <input
                id="yearsOfExport"
                name="yearsOfExport"
                type="number"
                min="0"
                value={formData.yearsOfExport}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter years of export experience"
                required
              />
              {fieldErrors.yearsOfExport && <p className="text-red-600 text-sm mt-2">{fieldErrors.yearsOfExport}</p>}
            </div>

            <div>
              <label htmlFor="globalPartnerships" className="block text-sm font-semibold text-gray-700 mb-3">
                Global Partnerships *
              </label>
              <input
                id="globalPartnerships"
                name="globalPartnerships"
                type="number"
                min="0"
                value={formData.globalPartnerships}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter number of global partnerships"
                required
              />
              {fieldErrors.globalPartnerships && (
                <p className="text-red-600 text-sm mt-2">{fieldErrors.globalPartnerships}</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
          <div className="flex items-start gap-3">
            <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="text-lg font-semibold text-blue-900 mb-2">Global Reach Guidelines</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Countries Served: Total number of countries where your products are available</li>
                <li>• Continents: Number of continents with active presence (max 7)</li>
                <li>• Years of Export: Total years of international export experience</li>
                <li>• Global Partnerships: Number of international business partnerships</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm cursor-pointer"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                Create Statistics
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
