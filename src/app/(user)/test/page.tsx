import { Calendar } from 'lucide-react';
import BackButton from '../../../components/test/Backbutton'; // Import the new Client Component


// Patient Details Form Server Component
export default function PatientDetailsPage() {
  return (
    <div className="min-h-screen bg-white">

      
      {/* Main Content */}
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Patient Information</h1>
            <p className="text-gray-500">Please provide your details to complete your booking</p>
          </div>

          <form action="/api/patient-details" method="POST" className="space-y-8">
            {/* Personal Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-600">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    defaultValue="John"
                    required
                    className="w-full h-11 px-3 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-600">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    defaultValue="Smith"
                    required
                    className="w-full h-11 px-3 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-600">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    defaultValue="john.smith@example.com"
                    required
                    className="w-full h-11 px-3 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-600">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    defaultValue="(555) 123-4567"
                    required
                    className="w-full h-11 px-3 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-600">Date of Birth</label>
                <div className="relative w-60">
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    defaultValue="1985-05-12"
                    required
                    className="w-full h-11 px-3 pr-10 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Medical History */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Medical History</h2>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">Previous Dental Work</label>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="rootCanal" 
                      name="previousWork" 
                      value="rootCanal"
                      className="w-5 h-5 text-sky-800 border-gray-300 rounded focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="rootCanal" className="text-sm text-gray-900">Root Canal</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="crowns" 
                      name="previousWork" 
                      value="crowns"
                      className="w-5 h-5 text-sky-800 border-gray-300 rounded focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="crowns" className="text-sm text-gray-900">Crowns or Bridges</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="fillings" 
                      name="previousWork" 
                      value="fillings"
                      defaultChecked
                      className="w-5 h-5 text-sky-800 border-gray-300 rounded focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="fillings" className="text-sm text-gray-900">Fillings</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="orthodontics" 
                      name="previousWork" 
                      value="orthodontics"
                      className="w-5 h-5 text-sky-800 border-gray-300 rounded focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="orthodontics" className="text-sm text-gray-900">Orthodontics (Braces)</label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">Do you have any allergies?</label>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      id="allergiesYes" 
                      name="hasAllergies" 
                      value="yes"
                      defaultChecked
                      className="w-5 h-5 text-sky-800 border-gray-300 focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="allergiesYes" className="text-sm text-gray-900">Yes</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      id="allergiesNo" 
                      name="hasAllergies" 
                      value="no"
                      className="w-5 h-5 text-sky-800 border-gray-300 focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="allergiesNo" className="text-sm text-gray-900">No</label>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="allergiesDetail" className="block text-sm font-medium text-gray-600">Please specify your allergies</label>
                  <textarea
                    id="allergiesDetail"
                    name="allergiesDetail"
                    defaultValue="Penicillin allergy"
                    rows={3}
                    className="w-full p-3 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="medications" className="block text-sm font-medium text-gray-600">Current Medications (if any)</label>
                <textarea
                  id="medications"
                  name="medications"
                  placeholder="List any medications you are currently taking..."
                  rows={3}
                  className="w-full p-3 bg-gray-50 rounded-lg border border-gray-300 text-sm placeholder-gray-400 text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                />
              </div>
            </div>

            {/* Insurance Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Insurance Information (Optional)</h2>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-600">Do you have dental insurance?</label>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      id="insuranceYes" 
                      name="hasInsurance" 
                      value="yes"
                      defaultChecked
                      className="w-5 h-5 text-sky-800 border-gray-300 focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="insuranceYes" className="text-sm text-gray-900">Yes</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      id="insuranceNo" 
                      name="hasInsurance" 
                      value="no"
                      className="w-5 h-5 text-sky-800 border-gray-300 focus:ring-sky-800 focus:ring-2"
                    />
                    <label htmlFor="insuranceNo" className="text-sm text-gray-900">No</label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="insuranceProvider" className="block text-sm font-medium text-gray-600">Insurance Provider</label>
                  <input
                    type="text"
                    id="insuranceProvider"
                    name="insuranceProvider"
                    defaultValue="DentalCare Plus"
                    className="w-full h-11 px-3 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="policyNumber" className="block text-sm font-medium text-gray-600">Policy/Member Number</label>
                  <input
                    type="text"
                    id="policyNumber"
                    name="policyNumber"
                    defaultValue="DC-123456789"
                    className="w-full h-11 px-3 bg-gray-50 rounded-lg border border-gray-300 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
              <label htmlFor="additionalNotes" className="block text-sm font-medium text-gray-600">Additional Notes or Concerns</label>
              <textarea
                id="additionalNotes"
                name="additionalNotes"
                placeholder="Any specific concerns or questions for the dentist..."
                rows={4}
                className="w-full p-3 bg-gray-50 rounded-lg border border-gray-300 text-sm placeholder-gray-400 text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-sky-800 focus:border-transparent"
              />
            </div>

            {/* Confirmation Checkboxes */}
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <input 
                  type="checkbox" 
                  id="confirmAccuracy" 
                  name="confirmAccuracy" 
                  required
                  defaultChecked
                  className="w-5 h-5 mt-0.5 text-sky-800 border-gray-300 rounded focus:ring-sky-800 focus:ring-2 flex-shrink-0"
                />
                <label htmlFor="confirmAccuracy" className="text-sm text-gray-900">I confirm that the information provided is accurate and complete to the best of my knowledge.</label>
              </div>
              
              <div className="flex items-start gap-2">
                <input 
                  type="checkbox" 
                  id="agreeToTerms" 
                  name="agreeToTerms" 
                  required
                  defaultChecked
                  className="w-5 h-5 mt-0.5 text-sky-800 border-gray-300 rounded focus:ring-sky-800 focus:ring-2 flex-shrink-0"
                />
                <label htmlFor="agreeToTerms" className="text-sm text-gray-900">I agree to the terms and conditions</label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4">
              <BackButton /> {/* Replaced with Client Component */}
              <button 
                type="submit"
                className="w-48 h-12 bg-sky-800 rounded-lg text-white text-base font-semibold hover:bg-sky-900 transition-colors"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}