import React, { useEffect, useState } from "react";
import {
  CheckCircle,
  XCircle,
  Eye,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Building,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  initializeAdminDummyData,
  getAdminPendingFacilities,
  updateFacilityStatus,
} from "../../utils/adminDummyData";

const FacilityApprovalPage = () => {
  const [facilities, setFacilities] = useState([]);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [actionType, setActionType] = useState("");
  const [comments, setComments] = useState("");

  useEffect(() => {
    initializeAdminDummyData();
    loadFacilities();
  }, []);

  const loadFacilities = () => {
    const data = getAdminPendingFacilities();
    setFacilities(data);
  };

  const handleAction = (facility, action) => {
    setSelectedFacility(facility);
    setActionType(action);
    setShowModal(true);
    setComments("");
  };

  const confirmAction = () => {
    if (!selectedFacility) return;

    const updatedFacilities = updateFacilityStatus(
      selectedFacility._id,
      actionType,
      comments
    );

    setFacilities(updatedFacilities);
    setShowModal(false);
    setSelectedFacility(null);

    toast.success(
      `Facility ${
        actionType === "approved" ? "approved" : "rejected"
      } successfully`
    );
  };

  const FacilityCard = ({ facility }) => (
    <div className="bg-white rounded-lg shadow-md border p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {facility.businessName}
          </h3>
          <p className="text-gray-600">{facility.ownerName}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            facility.status === "pending"
              ? "bg-yellow-100 text-yellow-800"
              : facility.status === "approved"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {facility.status.charAt(0).toUpperCase() + facility.status.slice(1)}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-2" />
          {facility.address}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Phone className="h-4 w-4 mr-2" />
          {facility.phone}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Mail className="h-4 w-4 mr-2" />
          {facility.email}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          Submitted: {new Date(facility.submittedAt).toLocaleDateString()}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-700 mb-2">{facility.description}</p>
        <div className="flex flex-wrap gap-2">
          {facility.sports.map((sport, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
            >
              {sport}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Photos:</p>
        <div className="flex space-x-2">
          {facility.photos.map((photo, index) => (
            <div
              key={index}
              className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-500 border"
            >
              {photo}
            </div>
          ))}
        </div>
      </div>

      {facility.status === "pending" && (
        <div className="flex space-x-3">
          <button
            onClick={() => handleAction(facility, "approved")}
            className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
          >
            <CheckCircle className="h-4 w-4" />
            <span>Approve</span>
          </button>
          <button
            onClick={() => handleAction(facility, "rejected")}
            className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
          >
            <XCircle className="h-4 w-4" />
            <span>Reject</span>
          </button>
          <button
            onClick={() => {
              setSelectedFacility(facility);
              setShowModal(true);
              setActionType("view");
            }}
            className="bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      )}

      {facility.status !== "pending" && facility.comments && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 font-medium">Admin Comments:</p>
          <p className="text-sm text-gray-700">{facility.comments}</p>
          {facility.reviewedAt && (
            <p className="text-xs text-gray-500 mt-1">
              Reviewed: {new Date(facility.reviewedAt).toLocaleString()}
            </p>
          )}
        </div>
      )}
    </div>
  );

  const Modal = () => {
    if (!showModal || !selectedFacility) return null;

    if (actionType === "view") {
      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedFacility.businessName}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Owner Details</h3>
                  <p className="text-gray-700">
                    Name: {selectedFacility.ownerName}
                  </p>
                  <p className="text-gray-700">
                    Email: {selectedFacility.email}
                  </p>
                  <p className="text-gray-700">
                    Phone: {selectedFacility.phone}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Facility Details
                  </h3>
                  <p className="text-gray-700">
                    Address: {selectedFacility.address}
                  </p>
                  <p className="text-gray-700">City: {selectedFacility.city}</p>
                  <p className="text-gray-700">
                    Description: {selectedFacility.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Sports Offered
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedFacility.sports.map((sport, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {sport}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Photos</h3>
                  <div className="grid grid-cols-3 gap-4 mt-2">
                    {selectedFacility.photos.map((photo, index) => (
                      <div
                        key={index}
                        className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 border"
                      >
                        {photo}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-md w-full">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {actionType === "approved" ? "Approve" : "Reject"} Facility
            </h2>

            <p className="text-gray-700 mb-4">
              Are you sure you want to{" "}
              {actionType === "approved" ? "approve" : "reject"}
              <strong> {selectedFacility.businessName}</strong>?
            </p>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comments{" "}
                {actionType === "rejected" ? "(Required)" : "(Optional)"}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={`Add comments for this ${actionType}...`}
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                disabled={actionType === "rejected" && !comments.trim()}
                className={`flex-1 px-4 py-2 text-white rounded-lg transition-colors ${
                  actionType === "approved"
                    ? "bg-green-600 hover:bg-green-700 disabled:bg-green-300"
                    : "bg-red-600 hover:bg-red-700 disabled:bg-red-300"
                }`}
              >
                {actionType === "approved" ? "Approve" : "Reject"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const pendingFacilities = facilities.filter((f) => f.status === "pending");
  const reviewedFacilities = facilities.filter((f) => f.status !== "pending");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Facility Approval
          </h1>
          <p className="text-gray-600 mt-2">
            Review and approve facility registrations
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Pending Approval
            </h3>
            <p className="text-3xl font-bold text-yellow-600">
              {pendingFacilities.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Total Reviewed
            </h3>
            <p className="text-3xl font-bold text-blue-600">
              {reviewedFacilities.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900">Approved</h3>
            <p className="text-3xl font-bold text-green-600">
              {reviewedFacilities.filter((f) => f.status === "approved").length}
            </p>
          </div>
        </div>

        {/* Pending Facilities */}
        {pendingFacilities.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Pending Facilities
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pendingFacilities.map((facility) => (
                <FacilityCard key={facility._id} facility={facility} />
              ))}
            </div>
          </div>
        )}

        {/* Reviewed Facilities */}
        {reviewedFacilities.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Reviewed Facilities
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {reviewedFacilities.map((facility) => (
                <FacilityCard key={facility._id} facility={facility} />
              ))}
            </div>
          </div>
        )}

        {facilities.length === 0 && (
          <div className="text-center py-12">
            <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">
              No facilities found
            </h3>
            <p className="text-gray-600">All facilities have been reviewed.</p>
          </div>
        )}

        <Modal />
      </div>
    </div>
  );
};

export default FacilityApprovalPage;
