"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Copy, Layout, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Browse",
          id: "browse",
        },
        {
          name: "Cloneables",
          id: "cloneables",
        },
        {
          name: "Community",
          id: "community",
        },
        {
          name: "About",
          id: "about",
        },
      ]}
      brandName="Movement"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Discover Movement websites built by the community"
      description="Browse, clone, and customize thousands of websites #MadeinWebflow. Join our directory to share your own movement-based projects today."
      buttons={[
        {
          text: "Explore Directory",
          href: "#browse",
        },
        {
          text: "Submit Your Work",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/desk-flat-lay-with-tablet_52683-86163.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-hands-holding-paper_23-2149930960.jpg",
          alt: "User avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-smartphone-display-mockup-white-background_9975-134379.jpg",
          alt: "User avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/vertical-shot-happy-smiling-woman-sitting-cafe-with-laptop_197531-22982.jpg",
          alt: "User avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-wearing-grey-turtleneck-eyeglasses_273609-13189.jpg",
          alt: "User avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-glasses_23-2148766932.jpg",
          alt: "User avatar 5",
        },
      ]}
      avatarText="Join 45,000+ creators"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="inline-image"
      useInvertedBackground={false}
      features={[
        {
          title: "Interactive Mouse Movement",
          description: "Learn from the most advanced mouse-tracking animations in the industry.",
          imageSrc: "http://img.b2bpic.net/free-photo/office-desk-table-with-computer-supplies-coffee-cup_93675-134618.jpg",
        },
        {
          title: "Cloneable Templates",
          description: "Start your projects faster with fully customizable community templates.",
          imageSrc: "http://img.b2bpic.net/free-photo/entrepreneur-examining-accountancy-data-reports-within-business-operations_482257-91725.jpg",
        },
        {
          title: "Share Your Showcase",
          description: "Add your personal project to our directory and gain community recognition.",
          imageSrc: "http://img.b2bpic.net/free-photo/rainbow-arrow-made-colorful-papers_23-2148091879.jpg",
        },
      ]}
      title="Why Join Our Directory?"
      description="Unlock a world of interactive design and shared creativity."
    />
  </div>

  <div id="browse" data-section="browse">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Circular Text Effect",
          price: "Cloneable",
          imageSrc: "http://img.b2bpic.net/free-photo/global-warming-inscription-white-background_23-2148115651.jpg",
        },
        {
          id: "p2",
          name: "iPhone Mockup Scroll",
          price: "Cloneable",
          imageSrc: "http://img.b2bpic.net/free-photo/incoming-call-screen-from-merry-christmas-happy-new-year-close-up_169016-43483.jpg",
        },
        {
          id: "p3",
          name: "Interactive Cards",
          price: "Cloneable",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-financial-consultancy-landing-page_23-2150871221.jpg",
        },
        {
          id: "p4",
          name: "Parallax Scroller",
          price: "Cloneable",
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-dice-with-abstract-scenery_23-2151045368.jpg",
        },
        {
          id: "p5",
          name: "3D Hero Interaction",
          price: "Cloneable",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-geometric_1048-13693.jpg",
        },
        {
          id: "p6",
          name: "Smooth Reveal Anim",
          price: "Cloneable",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-luxury-gradient-blue-background-smooth-dark-blue-with-black-vignette-studio-banner_1258-85466.jpg",
        },
      ]}
      title="Featured Movement Sites"
      description="The most liked and cloneable sites currently in our database."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          title: "Total Sites",
          value: "12,500+",
          icon: Layout,
        },
        {
          id: "m2",
          title: "Active Members",
          value: "45,000",
          icon: Users,
        },
        {
          id: "m3",
          title: "Clones Made",
          value: "2.1M",
          icon: Copy,
        },
      ]}
      title="Community Growth"
      description="Our movement directory is expanding daily with new talent."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "@sarahdesigns",
          testimonial: "This platform transformed how I showcase my client work.",
          imageSrc: "http://img.b2bpic.net/free-photo/videographer-smiling-camera-working-computer-editing-video-footage-audio-app-sitting-mo_482257-2649.jpg",
        },
        {
          id: "t2",
          name: "Mark L.",
          handle: "@markmoves",
          testimonial: "I love the mouse interaction libraries shared here.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-rose_181624-35417.jpg",
        },
        {
          id: "t3",
          name: "Elena R.",
          handle: "@elena_dev",
          testimonial: "The community support is second to none.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-confident-man_1098-18449.jpg",
        },
        {
          id: "t4",
          name: "David W.",
          handle: "@david_creative",
          testimonial: "So many great cloneables to learn from.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-confident-pensive-businessman-working-standing-table-notepad-looking-white-modern-office-interior_176420-2614.jpg",
        },
        {
          id: "t5",
          name: "Kim T.",
          handle: "@kim_interactive",
          testimonial: "Finally found a place for movement designs.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyous-photographer-selecting-best-pictures-editorial-content_482257-116558.jpg",
        },
      ]}
      title="What Community Says"
      description="Hear from designers who showcase their work here."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How can I add my site?",
          content: "Simply fill out the submission form with your site link and brief info.",
        },
        {
          id: "f2",
          title: "Is it free to join?",
          content: "Yes, our community directory is completely free for everyone.",
        },
        {
          id: "f3",
          title: "Can I clone other designs?",
          content: "Yes, if the creator has marked their project as a cloneable site.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about joining our directory."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Add Yourself Today"
      description="Ready to showcase your talent? Fill out the form and become part of our movement community."
      inputs={[
        {
          name: "fullName",
          type: "text",
          placeholder: "Your Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "siteUrl",
          type: "text",
          placeholder: "Project Link (URL)",
          required: true,
        },
      ]}
      textarea={{
        name: "description",
        placeholder: "Tell us about your movement-based project.",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/person-typing-into-ai-chatbot-system-automate-her-workflow-home-office_482257-122978.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Movement"
      columns={[
        {
          title: "Resources",
          items: [
            {
              label: "Community Home",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
          ],
        },
        {
          title: "Directory",
          items: [
            {
              label: "Browse",
              href: "#",
            },
            {
              label: "Submit Site",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
