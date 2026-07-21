import React from 'react';
import { FiUsers, FiAward, FiEye } from 'react-icons/fi';

const About = () => {
  return (
    <div className="space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900">
          About EventHub
        </h1>
        <p className="text-lg text-neutral-600">
          EventHub is a modern, full-stack event registration and management portal designed to streamline bookings and check-ins for university campus programs, tech conferences, workshops, and exhibitions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        <div className="border border-neutral-100 p-6 rounded-2xl bg-white shadow-card space-y-4 text-center">
          <div className="mx-auto w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
            <FiEye className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">Our Vision</h3>
          <p className="text-neutral-500 text-sm">
            Providing user-friendly digital tools to connect event coordinators with enthusiastic attendees effortlessly, eliminating physical line queues and booking conflicts.
          </p>
        </div>

        <div className="border border-neutral-100 p-6 rounded-2xl bg-white shadow-card space-y-4 text-center">
          <div className="mx-auto w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
            <FiUsers className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">Cooperative Focus</h3>
          <p className="text-neutral-500 text-sm">
            Enabling team administration. Organizers can manage event seat limits, export registrations, analyze category statistics, and update info in real time.
          </p>
        </div>

        <div className="border border-neutral-100 p-6 rounded-2xl bg-white shadow-card space-y-4 text-center">
          <div className="mx-auto w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
            <FiAward className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">Premium Standards</h3>
          <p className="text-neutral-500 text-sm">
            Leveraging Java Spring Boot, MySQL Data JPA, secure JWT tokens, and React Hooks with custom styling to build a fast, secure, class-project utility.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
