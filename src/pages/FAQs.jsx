import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'What is biomass fuel?',
      answer: 'Biomass fuel refers to energy derived from organic matter like crop residue, agricultural waste, and wood. Our biomass pellets and briquettes are made from agricultural residue that would otherwise be burned in fields.'
    },
    {
      question: 'How is your biomass produced?',
      answer: 'We collect agricultural residue like paddy straw and wheat straw from local farmers, dry and process it, then compress it into pellets or briquettes using our industrial equipment. Every batch is tested for quality.'
    },
    {
      question: 'What is the difference between pellets and briquettes?',
      answer: 'Pellets are small cylinders (6-8mm diameter) ideal for automated feeding systems. Briquettes are larger blocks (40x40x50mm) suited for manual feeding. Briquettes have higher energy density and longer burn time.'
    },
    {
      question: 'What is the calorific value of your fuel?',
      answer: 'Pellets have 16-18 MJ/kg, while briquettes have 18-20 MJ/kg. This varies slightly based on raw material composition and moisture content, but all our fuel is tested before dispatch.'
    },
    {
      question: 'What is the ash content?',
      answer: 'Our pellets have less than 5% ash, and briquettes have less than 4%. Low ash content means less furnace cleaning and higher efficiency.'
    },
    {
      question: 'Can I use biomass in my existing coal furnace?',
      answer: 'Yes, in many cases. Biomass can be used as a drop-in replacement for coal in existing furnaces, though some minor adjustments may be needed. We recommend consulting with your furnace manufacturer or our technical team.'
    },
    {
      question: 'How is your biomass stored?',
      answer: 'Our fuel should be stored in a dry place with good ventilation. Bags should be kept off the ground and away from moisture. Properly stored fuel can maintain quality for 6-12 months.'
    },
    {
      question: 'Do you offer delivery?',
      answer: 'Yes, we offer flexible delivery options. We can supply bagged fuel for smaller quantities or bulk loose material for larger orders. Contact our sales team for delivery rates and scheduling.'
    },
    {
      question: 'What certifications do you have?',
      answer: 'We follow industry standards for biomass fuel quality. Every batch is tested for moisture, ash content, and energy value. We\'re committed to consistent, high-quality fuel.'
    },
    {
      question: 'How do I place an order?',
      answer: 'Simply contact our sales team via phone or email, or fill out the contact form on our website. We\'ll discuss your requirements, provide a quote, and arrange delivery.'
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <main>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about our biomass fuels</p>
        </div>
      </header>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div className="faq-section">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${openIndex === index ? 'is-open' : ''}`}
              >
                <button
                  className="faq-toggle"
                  onClick={() => toggleFAQ(index)}
                >
                  {faq.question}
                </button>
                <div className="faq-content">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section on-cream">
        <div className="container">
          <div style={{textAlign: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto'}}>
            <h2>Didn't Find Your Answer?</h2>
            <p style={{marginTop: 'var(--sp-5)', fontSize: 'var(--text-lg)'}}>
              Reach out to our team directly. We're happy to help with any questions.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{marginTop: 'var(--sp-6)'}}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
