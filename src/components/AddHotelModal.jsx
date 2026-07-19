import React, { useState } from 'react';
import { X, Building2, MapPin, Phone, Globe, Image as ImageIcon, CheckCircle, Info, AlertCircle } from 'lucide-react';
import { autoFillHotel } from "../api/hotelService";
export default function AddHotelModal({ onClose, onSubmit }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [isAutoFilling, setIsAutoFilling] = useState(false);

  const [aiConfidence, setAiConfidence] = useState(null);
  const [formData, setFormData] = useState({
    id: crypto.randomUUID(), 
    name: "",
    brand: "",
    category: "",
    starRating: "",
    description: "",
    address: "",
    area: "",
    city: "",
    district: "",
    state: "",
    country: "",
    pincode: "",
    latitude: "",
    longitude: "",
    phone: "",
    alternatePhone: "",
    email: "",
    website: "",
    checkIn: "",
    checkOut: "",
    pricePerNight: "", 
    currency: "INR", 
    thumbnail: "",
    mapImage: "",
    googleMapLink: "",
    popularFor: "",
    status: "",
    amenities: "", 
    images: "" 
  });
 

  const handleAutoFill = async () => {

    if (!formData.name.trim()) {

        alert("Enter Hotel Name");

        return;

    }

    if (!formData.city.trim()) {

        alert("Enter City");

        return;

    }

    try {

        setIsAutoFilling(true);

        const data = await autoFillHotel(

            formData.name,

            formData.city

        );

        setFormData(prev => ({

            ...prev,

            ...data,

            amenities:
                Array.isArray(data.amenities)
                    ? data.amenities.join(", ")
                    : "",

            images:
                Array.isArray(data.images)
                    ? data.images.join(", ")
                    : ""

        }));

        setAiConfidence(data.confidence || null);

    } catch (e) {

        console.error(e);

        alert("Unable to auto fill hotel details.");

    } finally {

        setIsAutoFilling(false);

    }

};
  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));

  setFieldErrors((prev) => ({
    ...prev,
    [name]: "",
  }));

  if (error) setError(null);
};
 
  const validateForm = () => {
  const errors = {};

  // Required Fields
  if (!formData.name.trim()) {
    errors.name = "Hotel name is required";
  }

  if (!formData.city.trim()) {
    errors.city = "City is required";
  }

  if (!formData.state.trim()) {
    errors.state = "State is required";
  }

  if (!formData.country.trim()) {
    errors.country = "Country is required";
  }

  if (!formData.address.trim()) {
    errors.address = "Address is required";
  }

  if (!formData.phone.trim()) {
    errors.phone = "Phone number is required";
  }

  // if (!formData.email.trim()) {
  //   errors.email = "Email is required";
  // }

  if (!formData.pricePerNight) {
    errors.pricePerNight = "Price is required";
  }

  if (!formData.starRating) {
    errors.starRating = "Star rating is required";
  }

  // Email Validation
  if (
    formData.email &&
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
  ) {
    errors.email = "Invalid email address";
  }

  // Phone Validation
  if (
    formData.phone &&
    !/^[6-9]\d{9}$/.test(formData.phone)
  ) {
    errors.phone = "Enter a valid 10-digit phone number";
  }

  // Alternate Phone
  if (
    formData.alternatePhone &&
    !/^[6-9]\d{9}$/.test(formData.alternatePhone)
  ) {
    errors.alternatePhone = "Invalid alternate phone number";
  }

  // Pincode
  if (
    formData.pincode &&
    !/^\d{6}$/.test(formData.pincode)
  ) {
    errors.pincode = "Pincode must be 6 digits";
  }

  // Website
  // if (
  //   formData.website &&
  //   !/^https?:\/\/.+/.test(formData.website)
  // ) {
  //   errors.website = "Website must start with http:// or https://";
  // }

  // Google Map
  if (
    formData.googleMapLink &&
    !/^https?:\/\/.+/.test(formData.googleMapLink)
  ) {
    errors.googleMapLink = "Invalid Google Map URL";
  }

  // Star Rating
  if (
    formData.starRating &&
    (formData.starRating < 1 || formData.starRating > 5)
  ) {
    errors.starRating = "Rating must be between 1 and 5";
  }

  // Price
  if (
    formData.pricePerNight &&
    Number(formData.pricePerNight) <= 0
  ) {
    errors.pricePerNight = "Price must be greater than 0";
  }

  // Latitude
  if (
    formData.latitude &&
    (Number(formData.latitude) < -90 ||
      Number(formData.latitude) > 90)
  ) {
    errors.latitude = "Latitude must be between -90 and 90";
  }

  // Longitude
  if (
    formData.longitude &&
    (Number(formData.longitude) < -180 ||
      Number(formData.longitude) > 180)
  ) {
    errors.longitude = "Longitude must be between -180 and 180";
  }
   // Name
if (!formData.name.trim()) {
  errors.name = "Hotel name is required";
} else if (formData.name.trim().length < 3) {
  errors.name = "Hotel name must be at least 3 characters";
}

// Brand
if (formData.brand && formData.brand.trim().length < 2) {
  errors.brand = "Brand name is too short";
}

// Category
if (!formData.category.trim()) {
  errors.category = "Category is required";
}

// Star Rating
if (!formData.starRating) {
  errors.starRating = "Star rating is required";
} else if (
  Number(formData.starRating) < 1 ||
  Number(formData.starRating) > 5
) {
  errors.starRating = "Rating must be between 1 and 5";
}

// Address
if (!formData.address.trim()) {
  errors.address = "Address is required";
}

// Area
if (formData.area && formData.area.trim().length < 2) {
  errors.area = "Area name is too short";
}

// City
if (!formData.city.trim()) {
  errors.city = "City is required";
}

// District
if (formData.district && formData.district.trim().length < 2) {
  errors.district = "District name is too short";
}

// State
if (!formData.state.trim()) {
  errors.state = "State is required";
}

// Country
if (!formData.country.trim()) {
  errors.country = "Country is required";
}

// Pincode
if (formData.pincode && !/^\d{6}$/.test(formData.pincode)) {
  errors.pincode = "Pincode must be 6 digits";
}

// Latitude
if (
  formData.latitude &&
  (Number(formData.latitude) < -90 ||
    Number(formData.latitude) > 90)
) {
  errors.latitude = "Latitude must be between -90 and 90";
}

// Longitude
if (
  formData.longitude &&
  (Number(formData.longitude) < -180 ||
    Number(formData.longitude) > 180)
) {
  errors.longitude = "Longitude must be between -180 and 180";
}

// Google Map
if (
  formData.googleMapLink &&
  !/^https?:\/\/.+/.test(formData.googleMapLink)
) {
  errors.googleMapLink = "Enter a valid Google Map URL";
}

// Phone
if (!formData.phone.trim()) {
  errors.phone = "Phone number is required";
} else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
  errors.phone = "Enter a valid 10-digit phone number";
}

// Alternate Phone
if (
  formData.alternatePhone &&
  !/^[6-9]\d{9}$/.test(formData.alternatePhone)
) {
  errors.alternatePhone = "Enter a valid alternate phone number";
}

// Email
if (
    formData.email &&
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
) {
    errors.email = "Invalid email address";
}

// // Website
// if (
//   formData.website &&
//   !/^https?:\/\/.+/.test(formData.website)
// ) {
//   errors.website = "Website must start with http:// or https://";
// }

// Check In
if (!formData.checkIn) {
  errors.checkIn = "Check-in time is required";
}

// Check Out
if (!formData.checkOut) {
  errors.checkOut = "Check-out time is required";
}

// Price
if (!formData.pricePerNight) {
  errors.pricePerNight = "Price is required";
} else if (Number(formData.pricePerNight) <= 0) {
  errors.pricePerNight = "Price must be greater than 0";
}

// Currency
if (!formData.currency.trim()) {
  errors.currency = "Currency is required";
}

// Thumbnail
if (!formData.thumbnail.trim() !== "") {
  // errors.thumbnail = "Thumbnail URL is required";
} else if (!/^https?:\/\/.+/.test(formData.thumbnail)) {
  errors.thumbnail = "Enter a valid image URL";
}

// Map Image
if (
  formData.mapImage &&
  !/^https?:\/\/.+/.test(formData.mapImage)
) {
  errors.mapImage = "Enter a valid image URL";
}

// Images
if (formData.images.trim() ) {
  const urls = formData.images.split(",");
  for (const url of urls) {
    if (!/^https?:\/\/.+/.test(url.trim())) {
      errors.images = "One or more image URLs are invalid";
      break;
    }
  }
}

// Amenities
if (!formData.amenities.trim()) {
  errors.amenities = "Please enter at least one amenity";
}

// Popular For
if (
  formData.popularFor &&
  formData.popularFor.trim().length < 3
) {
  errors.popularFor = "Popular For must be at least 3 characters";
}

// Status
if (!formData.status) {
  errors.status = "Please select a status";
}
  setFieldErrors(errors);

  return Object.keys(errors).length === 0;
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (!validateForm()) {
    setIsSubmitting(false);
    return;
}
    
    // Process arrays from comma-separated strings
    const form = new FormData();

// Basic Information
form.append("name", formData.name);
form.append("brand", formData.brand);
form.append("category", formData.category);
form.append("starRating", formData.starRating);
form.append("description", formData.description);

// Location
form.append("address", formData.address);
form.append("area", formData.area);
form.append("city", formData.city);
form.append("district", formData.district);
form.append("state", formData.state);
form.append("country", formData.country);
form.append("pincode", formData.pincode);

form.append("latitude", formData.latitude);
form.append("longitude", formData.longitude);

// Contact
form.append("phone", formData.phone);
form.append("alternatePhone", formData.alternatePhone);
form.append("email", formData.email);
form.append("website", formData.website);

// Booking
form.append("checkIn", formData.checkIn);
form.append("checkOut", formData.checkOut);
form.append("pricePerNight", formData.pricePerNight);
form.append("currency", formData.currency);

// Others
form.append("googleMapLink", formData.googleMapLink);
form.append("mapImage", formData.mapImage);
form.append("popularFor", formData.popularFor);
form.append("status", formData.status);

form.append("amenities", formData.amenities);

// URL thumbnail (if user entered one)

if (formData.thumbnail) {
    form.append("thumbnail", formData.thumbnail);
}

// File thumbnail (if selected)

if (thumbnailFile) {
    form.append("thumbnailFile", thumbnailFile);
}

// Gallery Files

galleryFiles.forEach(file => {
    form.append("galleryImages", file);
});

const response = await fetch(
    "http://localhost:8082/hotels/create",
    {
        method: "POST",
        body: form
    }
);

if (!response.ok) {
    throw new Error("Failed to save hotel");
}

const savedHotel = await response.json();

if (onSubmit) {
    onSubmit(savedHotel);
}

onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
              <Building2 className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Add New Hotel</h2>
              <p className="text-sm text-slate-500">Fill in the details to register a new hotel</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Error Message Display */}
          {error && (
            <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-600">
              <AlertCircle className="h-5 w-5" />
              <p>{error}</p>
            </div>
          )}

          <form id="add-hotel-form" onSubmit={handleSubmit} className="space-y-8">
            {/* General Information */}
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 border-b pb-2">
                <Info className="h-4 w-4 text-blue-500" /> General Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  {/* Hotel Name */}
  <div>
    <label className="mb-1 block text-sm font-medium text-slate-700">
      Name <span className="text-red-500">*</span>
    </label>

    <input
      name="name"
      value={formData.name}
      onChange={handleChange}
      placeholder="Hotel Name"
      className={`w-full rounded-lg px-3 py-2 outline-none transition
      ${
        fieldErrors.name
          ? "border border-red-500 focus:ring-red-500"
          : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      }`}
    />

    {fieldErrors.name && (
      <p className="mt-1 text-sm text-red-500">
        {fieldErrors.name}
      </p>
    )}
  </div>

  {/* Brand */}
  <div>
    <label className="mb-1 block text-sm font-medium text-slate-700">
      Brand
    </label>

    <input
      name="brand"
      value={formData.brand}
      onChange={handleChange}
      placeholder="Brand Name"
      className={`w-full rounded-lg px-3 py-2 outline-none transition
      ${
        fieldErrors.brand
          ? "border border-red-500"
          : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      }`}
    />

    {fieldErrors.brand && (
      <p className="mt-1 text-sm text-red-500">
        {fieldErrors.brand}
      </p>
    )}
  </div>

  {/* Category */}
  <div>
    <label className="mb-1 block text-sm font-medium text-slate-700">
      Category <span className="text-red-500">*</span>
    </label>

    <input
      name="category"
      value={formData.category}
      onChange={handleChange}
      placeholder="e.g. Resort, Business"
      className={`w-full rounded-lg px-3 py-2 outline-none transition
      ${
        fieldErrors.category
          ? "border border-red-500"
          : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      }`}
    />

    {fieldErrors.category && (
      <p className="mt-1 text-sm text-red-500">
        {fieldErrors.category}
      </p>
    )}
  </div>

  {/* Star Rating */}
  <div>
    <label className="mb-1 block text-sm font-medium text-slate-700">
      Star Rating <span className="text-red-500">*</span>
    </label>

    <input
      type="number"
      name="starRating"
      min={1}
      max={5}
      value={formData.starRating}
      onChange={handleChange}
      placeholder="1-5"
      className={`w-full rounded-lg px-3 py-2 outline-none transition
      ${
        fieldErrors.starRating
          ? "border border-red-500"
          : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      }`}
    />

    {fieldErrors.starRating && (
      <p className="mt-1 text-sm text-red-500">
        {fieldErrors.starRating}
      </p>
    )}
  </div>

</div>

<div className="mt-4 flex justify-end">

  <button
    type="button"
    onClick={handleAutoFill}
    disabled={isAutoFilling}
    className="rounded-lg bg-violet-600 px-5 py-2 text-white hover:bg-violet-700 disabled:opacity-50"
  >
    {isAutoFilling
      ? "🤖 Auto Filling..."
      : "🤖 Auto Fill with AI"}
  </button>

</div>
  <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[80px]" placeholder="Hotel description..." />
                </div>
              </div>
            

            {/* Location */}
<div className="space-y-4">
  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 border-b pb-2">
    <MapPin className="h-4 w-4 text-blue-500" /> Location Details
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

    {/* Address */}
    <div className="md:col-span-2 lg:col-span-3">
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Address <span className="text-red-500">*</span>
      </label>

      <input
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Full Address"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.address
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.address && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.address}</p>
      )}
    </div>

    {/* Area */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Area
      </label>

      <input
        name="area"
        value={formData.area}
        onChange={handleChange}
        placeholder="Area"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.area
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.area && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.area}</p>
      )}
    </div>

    {/* City */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        City <span className="text-red-500">*</span>
      </label>

      <input
        name="city"
        value={formData.city}
        onChange={handleChange}
        placeholder="City"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.city
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.city && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.city}</p>
      )}
    </div>

    {/* District */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        District
      </label>

      <input
        name="district"
        value={formData.district}
        onChange={handleChange}
        placeholder="District"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.district
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.district && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.district}</p>
      )}
    </div>

    {/* State */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        State <span className="text-red-500">*</span>
      </label>

      <input
        name="state"
        value={formData.state}
        onChange={handleChange}
        placeholder="State"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.state
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.state && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.state}</p>
      )}
    </div>

    {/* Country */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Country <span className="text-red-500">*</span>
      </label>

      <input
        name="country"
        value={formData.country}
        onChange={handleChange}
        placeholder="Country"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.country
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.country && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.country}</p>
      )}
    </div>

    {/* Pincode */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Pincode
      </label>

      <input
        name="pincode"
        maxLength={6}
        value={formData.pincode}
        onChange={handleChange}
        placeholder="Pincode"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.pincode
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.pincode && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.pincode}</p>
      )}
    </div>

    {/* Latitude */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Latitude
      </label>

      <input
        type="number"
        step="any"
        name="latitude"
        value={formData.latitude}
        onChange={handleChange}
        placeholder="28.7041"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.latitude
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.latitude && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.latitude}</p>
      )}
    </div>

    {/* Longitude */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Longitude
      </label>

      <input
        type="number"
        step="any"
        name="longitude"
        value={formData.longitude}
        onChange={handleChange}
        placeholder="77.1025"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.longitude
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.longitude && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.longitude}</p>
      )}
    </div>

    {/* Google Map Link */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Google Map Link
      </label>

      <input
        type="url"
        name="googleMapLink"
        value={formData.googleMapLink}
        onChange={handleChange}
        placeholder="https://maps.google.com/..."
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.googleMapLink
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.googleMapLink && (
        <p className="mt-1 text-sm text-red-500">
          {fieldErrors.googleMapLink}
        </p>
      )}
    </div>

  </div>
</div>

            {/* Contact & Booking */}
<div className="space-y-4">
  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 border-b pb-2">
    <Phone className="h-4 w-4 text-blue-500" /> Contact & Booking
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

    {/* Phone */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Phone <span className="text-red-500">*</span>
      </label>

      <input
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        maxLength={10}
        placeholder="Phone Number"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.phone
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.phone && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.phone}</p>
      )}
    </div>

    {/* Alternate Phone */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Alternate Phone
      </label>

      <input
        name="alternatePhone"
        value={formData.alternatePhone}
        onChange={handleChange}
        maxLength={10}
        placeholder="Alternate Phone"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.alternatePhone
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.alternatePhone && (
        <p className="mt-1 text-sm text-red-500">
          {fieldErrors.alternatePhone}
        </p>
      )}
    </div>

    {/* Email */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Email <span className="text-red-500">*</span>
      </label>

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email Address"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.email
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.email && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.email}</p>
      )}
    </div>

    {/* Website */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Website
      </label>

      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleChange}
        placeholder="https://..."
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.website
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.website && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.website}</p>
      )}
    </div>

    {/* Check In */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Check In Time <span className="text-red-500">*</span>
      </label>

      <input
        type="time"
        name="checkIn"
        value={formData.checkIn}
        onChange={handleChange}
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.checkIn
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.checkIn && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.checkIn}</p>
      )}
    </div>

    {/* Check Out */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Check Out Time <span className="text-red-500">*</span>
      </label>

      <input
        type="time"
        name="checkOut"
        value={formData.checkOut}
        onChange={handleChange}
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.checkOut
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.checkOut && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.checkOut}</p>
      )}
    </div>

    {/* Price */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Price Per Night <span className="text-red-500">*</span>
      </label>

      <input
        type="number"
        min="1"
        name="pricePerNight"
        value={formData.pricePerNight}
        onChange={handleChange}
        placeholder="e.g. 2500"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.pricePerNight
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.pricePerNight && (
        <p className="mt-1 text-sm text-red-500">
          {fieldErrors.pricePerNight}
        </p>
      )}
    </div>

    {/* Currency */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Currency
      </label>

      <input
        name="currency"
        value={formData.currency}
        onChange={handleChange}
        placeholder="INR"
        className={`w-full rounded-lg px-3 py-2 outline-non  e transition ${
          fieldErrors.currency
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.currency && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.currency}</p>
      )}
    </div>

  </div>
</div>

            {/* Media & Others */}
<div className="space-y-4">
  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 border-b pb-2">
    <ImageIcon className="h-4 w-4 text-blue-500" /> Media & Extras
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

    {/* Thumbnail URL */}
    <div>
  <label className="mb-1 block text-sm font-medium text-slate-700">
    Thumbnail URL <span className="text-red-500">*</span>
  </label>

  <input
    type="url"
    name="thumbnail"
    value={formData.thumbnail}
    onChange={handleChange}
    placeholder="Paste Image URL"
    className={`w-full rounded-lg px-3 py-2 outline-none ${
      fieldErrors.thumbnail
        ? "border border-red-500"
        : "border border-slate-300"
    }`}
  />

  <div className="my-2 text-center text-gray-500 text-sm">
    OR
  </div>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setThumbnailFile(e.target.files[0])}
    className="block w-full text-sm text-gray-600
    file:mr-4 file:rounded-md file:border-0
    file:bg-blue-100 file:px-4 file:py-2
    file:text-blue-700 hover:file:bg-blue-200"
  />

  {thumbnailFile && (
    <img
      src={URL.createObjectURL(thumbnailFile)}
      alt="Thumbnail Preview"
      className="mt-3 h-28 w-full rounded-lg object-cover"
    />
  )}

  {fieldErrors.thumbnail && (
    <p className="mt-1 text-sm text-red-500">
      {fieldErrors.thumbnail}
    </p>
  )}
</div>

    {/* Map Image URL */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Map Image URL
      </label>

      <input
        type="url"
        name="mapImage"
        value={formData.mapImage}
        onChange={handleChange}
        placeholder="Map Image URL"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.mapImage
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.mapImage && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.mapImage}</p>
      )}
    </div>

    {/* Images */}
    <div className="md:col-span-2">
  <label className="mb-1 block text-sm font-medium text-slate-700">
    Gallery Images
  </label>

  <input
    name="images"
    value={formData.images}
    onChange={handleChange}
    placeholder="Paste image URLs separated by commas"
    className={`w-full rounded-lg px-3 py-2 outline-none ${
      fieldErrors.images
        ? "border border-red-500"
        : "border border-slate-300"
    }`}
  />

  <div className="my-2 text-center text-gray-500 text-sm">
    OR
  </div>

  <input
    type="file"
    multiple
    accept="image/*"
    onChange={(e) => setGalleryFiles([...e.target.files])}
    className="block w-full text-sm text-gray-600
    file:mr-4 file:rounded-md file:border-0
    file:bg-blue-100 file:px-4 file:py-2
    file:text-blue-700 hover:file:bg-blue-200"
  />

  {galleryFiles.length > 0 && (
    <div className="mt-3 grid grid-cols-4 gap-2">
      {galleryFiles.map((file, index) => (
        <img
          key={index}
          src={URL.createObjectURL(file)}
          alt=""
          className="h-24 w-full rounded-lg object-cover"
        />
      ))}
    </div>
  )}

  {fieldErrors.images && (
    <p className="mt-1 text-sm text-red-500">
      {fieldErrors.images}
    </p>
  )}
</div>

    {/* Amenities */}
    <div className="md:col-span-2">
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Amenities <span className="text-red  -500">*</span>
      </label>

      <input
        name="amenities"
        value={formData.amenities}
        onChange={handleChange}
        placeholder="WiFi, Pool, Spa..."
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.amenities
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.amenities && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.amenities}</p>
      )}
    </div>

    {/* Popular For */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Popular For
      </label>

      <input
        name="popularFor"
        value={formData.popularFor}
        onChange={handleChange}
        placeholder="e.g. Couples, Families"
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.popularFor
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      />

      {fieldErrors.popularFor && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.popularFor}</p>
      )}
    </div>

    {/* Status */}
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Status <span className="text-red-500">*</span>
      </label>

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className={`w-full rounded-lg px-3 py-2 outline-none transition ${
          fieldErrors.status
            ? "border border-red-500"
            : "border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        }`}
      >
        <option value="">Select Status</option>
        <option value="ACTIVE">Active</option>
        <option value="INACTIVE">Inactive</option>
        <option value="MAINTENANCE">Maintenance</option>
      </select>

      {fieldErrors.status && (
        <p className="mt-1 text-sm text-red-500">{fieldErrors.status}</p>
      )}
    </div>

  </div>
</div>
            
          </form>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            type="button"
            disabled={isSubmitting}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="add-hotel-form"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                 <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                 Saving...
              </span>
            ) : (
              <>
                <CheckCircle className="h-4 w-4" />
                Save Hotel
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}