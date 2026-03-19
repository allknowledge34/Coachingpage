"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHeader from "@/components/page-header"
import { motion } from "framer-motion"
import { siteData } from "@/lib/data"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react"

export default function ContactPage() {
  // Get contact page configuration from data.ts
  const { contact } = siteData
  const { heading, contactInfo, form, map } = contact

  const [formData, setFormData] = useState(
    form.fields.reduce(
      (acc, field) => {
        acc[field.name] = ""
        return acc
      },
      {} as Record<string, string>,
    ),
  )

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { toast } = useToast()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Message sent",
        description: "We've received your message and will get back to you soon!",
      })
      setIsSubmitting(false)
      setIsSubmitted(true)

      // Reset form after showing success message
      setTimeout(() => {
        setFormData(
          form.fields.reduce(
            (acc, field) => {
              acc[field.name] = ""
              return acc
            },
            {} as Record<string, string>,
          ),
        )
        setIsSubmitted(false)
      }, 3000)
    }, 1500)
  }

  // Icon mapping function
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "map-pin":
        return <MapPin className="h-6 w-6" />
      case "phone":
        return <Phone className="h-6 w-6" />
      case "mail":
        return <Mail className="h-6 w-6" />
      case "clock":
        return <Clock className="h-6 w-6" />
      default:
        return null
    }
  }

  return (
    <main>
      <Header />
      <PageHeader pageKey="contact" />

      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold mb-6">{heading.title}</h2>
              <p className="text-muted-foreground mb-8">{heading.description}</p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <CardContent className="p-0">
                      <div className="flex items-start p-4">
                        <div className="flex-shrink-0 mr-4">
                          <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-orange-600">
                            {getIcon(item.icon)}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-medium">{item.title}</h3>
                          {Array.isArray(item.content) ? (
                            item.content.map((line, i) => (
                              <p key={i} className="text-muted-foreground mt-1">
                                {line}
                              </p>
                            ))
                          ) : (
                            <p className="text-muted-foreground mt-1">{item.content}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-none shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">{form.title}</h2>

                  {isSubmitted ? (
                    <motion.div
                      className="flex flex-col items-center justify-center py-12 text-center"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-16 h-16 rounded-full bg-teal-500/10 flex items-center justify-center text-orange-600 mb-4">
                        <CheckCircle className="h-8 w-8" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{form.successMessage.title}</h3>
                      <p className="text-muted-foreground">{form.successMessage.description}</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {form.fields
                          .filter((field) => field.type !== "textarea" && !field.fullWidth)
                          .map((field) => (
                            <div key={field.name} className="space-y-2">
                              <Label htmlFor={field.name}>{field.label}</Label>
                              <Input
                                id={field.name}
                                name={field.name}
                                type={field.type}
                                value={formData[field.name]}
                                onChange={handleChange}
                                placeholder={field.placeholder}
                                required={field.required}
                              />
                            </div>
                          ))}
                      </div>

                      {form.fields
                        .filter((field) => field.fullWidth && field.type !== "textarea")
                        .map((field) => (
                          <div key={field.name} className="space-y-2">
                            <Label htmlFor={field.name}>{field.label}</Label>
                            <Input
                              id={field.name}
                              name={field.name}
                              type={field.type}
                              value={formData[field.name]}
                              onChange={handleChange}
                              placeholder={field.placeholder}
                              required={field.required}
                            />
                          </div>
                        ))}

                      {form.fields
                        .filter((field) => field.type === "textarea")
                        .map((field) => (
                          <div key={field.name} className="space-y-2">
                            <Label htmlFor={field.name}>{field.label}</Label>
                            <Textarea
                              id={field.name}
                              name={field.name}
                              value={formData[field.name]}
                              onChange={handleChange}
                              placeholder={field.placeholder}
                              rows={field.rows || 6}
                              required={field.required}
                            />
                          </div>
                        ))}

                      <Button
                        type="submit"
                        className="w-full bg-orange-600 hover:bg-teal-700 flex items-center justify-center gap-2"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>{form.submitButton.text}</span>
                          </>
                        )}

                      </Button>

                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      {map.enabled && (
        <section className="py-16">
          <div className="container">
            <motion.div
              className="rounded-xl overflow-hidden shadow-lg relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ height: map.height}}
            >
              <iframe
                src={map.src}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}