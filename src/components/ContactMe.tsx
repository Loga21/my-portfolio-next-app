import React, { ChangeEvent, FormEvent, useRef, useState } from "react";
import { IoIosMail } from "react-icons/io";
import { BiSolidPhoneCall } from "react-icons/bi";
import { IoLocationSharp } from "react-icons/io5";
import Spinner from "./reusable/Spinner";
import Alert from "./reusable/Alert";
import { MdError } from "react-icons/md";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface Errors {
  name: string;
  email: string;
}

const ContactMe = () => {
  const emailRef = useRef<HTMLInputElement>(null!);
  const nameRef = useRef<HTMLInputElement>(null!);
  const [form, setForm] = useState<{
    loading: boolean;
    error: null | string;
    data: null | string;
  }>({
    loading: false,
    error: null,
    data: null,
  });
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({
    name: "",
    email: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const onlyNums = value.replace(/[^0-9]/g, '');
      setFormData({
        ...formData,
        [name]: onlyNums,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
    setErrors((err) => ({ ...err, [name]: '' }));
  };

  function emailValidation(email: string): boolean {
    const regex = /\S+@\S+\.\S+/;
    return regex.test(email);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let hasErrors = false;

    if (!formData.name) {
      setErrors((prev) => ({ ...prev, name: 'Name is required' }));
      hasErrors = true;
    }
    if (!formData.email) {
      setErrors((prev) => ({ ...prev, email: 'Email is required' }));
      hasErrors = true;
    }
    if (!emailValidation(formData.email)) {
      setErrors((prev) => ({ ...prev, email: 'Enter a valid Email' }));
      hasErrors = true;
    }

    if (!formData.name) {
      nameRef?.current?.focus();
    } else if (!formData.email || !emailValidation(formData.email)) {
      emailRef?.current?.focus();
    }

    if (hasErrors) return;

    setForm((prev) => ({ ...prev, loading: true }));
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setForm((prev) => ({ ...prev, loading: false, data: 'Message sent successfully!' }));
    } else {
      setForm((prev) => ({ ...prev, loading: false, error: 'Failed to send message.' }));
    }
  };

  const contactDetails = [
    {
      id: 1,
      detail: "logaprabhaannadurai@gmail.com",
      icon: <IoIosMail className="text-2xl" />,
    },
    {
      id: 2,
      detail: "8300609546",
      icon: <BiSolidPhoneCall className="text-2xl" />,
    },
    {
      id: 3,
      detail: "Coimbatore, India",
      icon: <IoLocationSharp className="text-2xl" />,
    },
  ];
  return (
    <div
      style={{ backgroundColor: "#323946" }}
      className="contact-me"
      id="contactMe"
    >
      <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center text-white">
        Contact <span style={{ color: "#00EEFF" }}>Me</span>
      </h1>
      <div className="lg:grid grid-cols-12 justify-center py-4 gap-12 mt-4 md:mt-8">
        <div className="text-white col-span-7">
          <h2
            className="text:lg lg:text-2xl font-bold"
            style={{ color: "#00EEFF" }}
          >
            Drop Me a Line,
          </h2>
          <p className="my-2 md:my-4 md:text-lg">
            Excited to dive into new ventures and collaborate on groundbreaking
            projects. As a dedicated React.js developer, I&apos;m keen to explore how
            I can contribute to your team&apos;s success. Feel free to connect!
          </p>
          {contactDetails?.map(({ detail, icon }) => {
            return (
              <div className="flex items-center py-2 gap-3" key={detail}>
                <div className="me-3" style={{ color: "#00EEFF" }}>
                  {icon}
                </div>
                <div className="md:text-lg break-all">{detail}</div>
              </div>
            );
          })}
        </div>
        {form.loading ? (
          <div className="col-span-5 flex items-center justify-center">
            <Spinner />
          </div>
        ) : form.data ? (
          <div className="col-span-5 m-auto max-w-md">
            <Alert type="success" message={form.data} />
          </div>
        ) : form.error ? (
          <div className="col-span-5 m-auto max-w-md">
            <Alert type="error" message={form.error} />
          </div>
        ) : (
        <form className="col-span-5 mt-10 lg:mt-0" onSubmit={handleSubmit}>
          <div className="mb-4 text-white">
            <label htmlFor="name" className="text-base font-semibold">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              // className="mt-1 block w-full p-3 rounded-md name-input"
              style={{ backgroundColor: "#1f242d" }}
              ref={nameRef}
              value={formData.name}
              onChange={handleChange}
              className={`${errors.name ? 'error-input' : ''} mt-1 w-full p-3 rounded-md name-input`}
            />
            {errors.name && <div className="flex items-center mt-2 gap-1"><MdError className="text-red-500" /> <p className="text-red-500 text-sm font-bold">{errors.name}</p></div>}
          </div>
          <div className="mb-4 text-white">
            <label htmlFor="email" className="text-base font-semibold">
              Email
            </label>
            <input
              type="text"
              id="email"
              name="email"
              // className="mt-1 block w-full p-3 rounded-md name-input"
              style={{ backgroundColor: "#1f242d" }}
              ref={emailRef}
              value={formData.email}
              onChange={handleChange}
              className={`${errors.email ? 'error-input' : ''} mt-1 w-full p-3 rounded-md name-input`}
            />
            {errors.email && <div className="flex items-center mt-2 gap-1"><MdError className="text-red-500" /> <p className="text-red-500 text-sm font-bold">{errors.email}</p></div>}
          </div>
          <div className="mb-4  text-white">
            <label htmlFor="phone" className="text-base font-semibold">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="mt-1 block w-full p-3 rounded-md name-input"
              style={{ backgroundColor: "#1f242d" }}
              maxLength={10}
              pattern="[0-9]*"
            />
          </div>
          <div className="mb-4 text-white">
            <label htmlFor="message" className="text-base font-semibold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="mt-1 block w-full p-3 rounded-md name-input"
              style={{ backgroundColor: "#1f242d" }}
            />
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className="px-5 py-2 rounded-full font-semibold text-dark mt-5 form-submit-btn"
            >
              Submit
            </button>
          </div>
        </form>)}
      </div>
    </div>
  );
};

export default ContactMe;
