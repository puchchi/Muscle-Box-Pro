"use client";

import { Zap, Leaf, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    icon: Zap,
    title: "Ready in 60 seconds",
    desc: "Touch the screen and your shake is blending. No clumps, perfectly smooth every time.",
    stat: "60s",
    statLabel: "Blend Time",
  },
  {
    icon: Leaf,
    title: "Real ingredients only",
    desc: "Fresh bananas, medjool dates, and premium whey isolate. No artificial junk, ever.",
    stat: "0",
    statLabel: "Artificial Add-ins",
  },
  {
    icon: Smartphone,
    title: "Smart & cashless",
    desc: "Track macros, save favorites, and pay with a tap. Full UPI support built in.",
    stat: "UPI",
    statLabel: "Payment Support",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-muted relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primary-ink mb-3 block">
              Why MuscleBoxPro
            </span>
            <h2
              className="font-display font-black text-foreground leading-none uppercase"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              Premium nutrition.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                Zero compromise.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground text-base leading-relaxed lg:text-right"
          >
            Forget warm shakers and lumpy powder. MuscleBoxPro makes
            barista-quality protein shakes to order, right where people work
            and train.
          </motion.p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default border border-gray-100"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-200">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>

              <h3 className="font-display font-black text-xl text-foreground mb-2 uppercase tracking-wide">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {feature.desc}
              </p>

              {/* Stat footer */}
              <div className="flex items-baseline gap-2 pt-5 border-t border-gray-100">
                <span
                  className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary leading-none"
                  style={{ fontSize: "1.75rem" }}
                >
                  {feature.stat}
                </span>
                <span className="text-xs text-gray-500">
                  {feature.statLabel}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full-width product image banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden shadow-lg"
        >
          <div className="relative h-[360px]">
            <Image
              src="/images/fresh_banana_date_protein_shake_advertising_shot.png"
              alt="A glass of fresh banana and date protein shake, with whole bananas and medjool dates beside it"
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
              style={{ objectPosition: "center 40%" }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8 sm:px-14">
            <div className="max-w-sm">
              <p className="text-sm font-medium text-primary mb-3">
                Made to order
              </p>
              <h3
                className="font-display font-black text-white uppercase leading-none mb-3"
                style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
              >
                Fresh protein.
                <br />
                Every shake.
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xs">
                Every shake is blended to order from sealed ingredients, so
                it is fresh every time.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
