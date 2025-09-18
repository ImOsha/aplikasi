"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  Clock,
  User,
  LogOut,
  Plus,
  History,
  X,
  CheckCircle,
  Video,
  MapPin,
  ExternalLink,
  ShoppingBag,
} from "lucide-react"
import { useRouter } from "next/navigation"

interface Appointment {
  id: string
  date: string
  time: string
  doctor: string
  type: string
  status: "confirmed" | "pending" | "cancelled"
  notes?: string
  meetingType: "offline" | "online"
  zoomLink?: string
}

export default function BookingPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"book" | "history">("book")
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "1",
      date: "2024-01-15",
      time: "10:00 AM",
      doctor: "Dr. Sarah Johnson",
      type: "General Checkup",
      status: "confirmed",
      meetingType: "offline",
    },
    {
      id: "2",
      date: "2024-01-20",
      time: "2:30 PM",
      doctor: "Dr. Michael Chen",
      type: "Cardiology",
      status: "pending",
      meetingType: "online",
      zoomLink: "https://zoom.us/j/1234567890",
    },
  ])

  const [bookingForm, setBookingForm] = useState({
    date: "",
    time: "",
    doctor: "",
    type: "",
    notes: "",
    meetingType: "offline" as "offline" | "online",
  })

  const generateZoomLink = () => {
    const meetingId = Math.floor(Math.random() * 9000000000) + 1000000000
    return `https://zoom.us/j/${meetingId}`
  }

  const handleLogout = () => {
    router.push("/")
  }

  const handleProfileRedirect = () => {
    router.push("/profile")
  }

  const handleUserProfileRedirect = () => {
    router.push("/user-profile")
  }

  const handleStoreRedirect = () => {
    router.push("/store")
  }

  const cancelAppointment = (id: string) => {
    setAppointments((prev) => prev.map((apt) => (apt.id === id ? { ...apt, status: "cancelled" as const } : apt)))
  }

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault()

    if (!bookingForm.date || !bookingForm.time || !bookingForm.doctor || !bookingForm.type) {
      alert("Please fill in all required fields")
      return
    }

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      date: bookingForm.date,
      time: bookingForm.time,
      doctor: bookingForm.doctor,
      type: bookingForm.type,
      status: "pending",
      notes: bookingForm.notes,
      meetingType: bookingForm.meetingType,
      zoomLink: bookingForm.meetingType === "online" ? generateZoomLink() : undefined,
    }

    setAppointments((prev) => [...prev, newAppointment])

    setBookingForm({
      date: "",
      time: "",
      doctor: "",
      type: "",
      notes: "",
      meetingType: "offline",
    })

    alert("Appointment booked successfully!")
    setActiveTab("history")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold text-foreground">MediCare Dashboard</h1>
            <p className="text-muted-foreground">Manage your appointments</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleStoreRedirect} className="flex items-center gap-2 bg-transparent">
              <ShoppingBag className="w-4 h-4" />
              Store
            </Button>
            <Button
              variant="outline"
              onClick={handleUserProfileRedirect}
              className="flex items-center gap-2 bg-transparent"
            >
              <User className="w-4 h-4" />
              My Profile
            </Button>
            <Button
              variant="outline"
              onClick={handleProfileRedirect}
              className="flex items-center gap-2 bg-transparent"
            >
              <User className="w-4 h-4" />
              Clinic Info
            </Button>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              Exit
            </Button>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant={activeTab === "book" ? "default" : "outline"}
            onClick={() => setActiveTab("book")}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Book Appointment
          </Button>
          <Button
            variant={activeTab === "history" ? "default" : "outline"}
            onClick={() => setActiveTab("history")}
            className="flex items-center gap-2"
          >
            <History className="w-4 h-4" />
            Booking History
          </Button>
        </div>

        {activeTab === "book" && (
          <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Book New Appointment
              </CardTitle>
              <CardDescription>Schedule your next medical appointment</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleBookAppointment} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Select Date *</label>
                    <input
                      type="date"
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="w-full h-11 px-3 rounded-md border border-border/50 bg-background/50 focus:bg-background focus:border-primary/50"
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Select Time *</label>
                    <select
                      value={bookingForm.time}
                      onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                      className="w-full h-11 px-3 rounded-md border border-border/50 bg-background/50 focus:bg-background focus:border-primary/50"
                      required
                    >
                      <option value="">Choose time</option>
                      <option value="9:00 AM">9:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Doctor *</label>
                  <select
                    value={bookingForm.doctor}
                    onChange={(e) => setBookingForm({ ...bookingForm, doctor: e.target.value })}
                    className="w-full h-11 px-3 rounded-md border border-border/50 bg-background/50 focus:bg-background focus:border-primary/50"
                    required
                  >
                    <option value="">Choose doctor</option>
                    <option value="Dr. Sarah Johnson">Dr. Sarah Johnson - General Medicine</option>
                    <option value="Dr. Michael Chen">Dr. Michael Chen - Cardiology</option>
                    <option value="Dr. Emily Williams">Dr. Emily Williams - Dermatology</option>
                    <option value="Dr. David Brown">Dr. David Brown - Orthopedics</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Appointment Type *</label>
                  <select
                    value={bookingForm.type}
                    onChange={(e) => setBookingForm({ ...bookingForm, type: e.target.value })}
                    className="w-full h-11 px-3 rounded-md border border-border/50 bg-background/50 focus:bg-background focus:border-primary/50"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="General Checkup">General Checkup</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Emergency">Emergency</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Meeting Type *</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setBookingForm({ ...bookingForm, meetingType: "offline" })}
                      className={`h-11 px-4 rounded-md border flex items-center justify-center gap-2 transition-colors ${
                        bookingForm.meetingType === "offline"
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background/50 border-border/50 hover:bg-background"
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                      In-Person Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingForm({ ...bookingForm, meetingType: "online" })}
                      className={`h-11 px-4 rounded-md border flex items-center justify-center gap-2 transition-colors ${
                        bookingForm.meetingType === "online"
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background/50 border-border/50 hover:bg-background"
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      Online Video Call
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Additional Notes (Optional)</label>
                  <textarea
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                    className="w-full h-20 px-3 py-2 rounded-md border border-border/50 bg-background/50 focus:bg-background focus:border-primary/50 resize-none"
                    placeholder="Any specific concerns or symptoms..."
                  />
                </div>

                <Button type="submit" className="w-full h-11 bg-primary hover:bg-primary/90 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Book Appointment
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {activeTab === "history" && (
          <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                Appointment History
              </CardTitle>
              <CardDescription>View and manage your appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/30"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{appointment.doctor}</h3>
                          <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            {appointment.meetingType === "online" ? (
                              <>
                                <Video className="w-3 h-3" />
                                Online
                              </>
                            ) : (
                              <>
                                <MapPin className="w-3 h-3" />
                                In-Person
                              </>
                            )}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{appointment.type}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(appointment.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {appointment.time}
                          </span>
                        </div>
                        {appointment.meetingType === "online" && appointment.zoomLink && (
                          <div className="flex items-center gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(appointment.zoomLink, "_blank")}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 flex items-center gap-1"
                            >
                              <Video className="w-3 h-3" />
                              Join Video Call
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          </div>
                        )}
                        {appointment.notes && (
                          <p className="text-sm text-muted-foreground italic">Notes: {appointment.notes}</p>
                        )}
                      </div>
                    </div>
                    {appointment.status !== "cancelled" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => cancelAppointment(appointment.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Cancel
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
