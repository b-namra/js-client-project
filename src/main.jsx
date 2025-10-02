import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Label, TextInput, Textarea } from 'flowbite-react';
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableHeadCell,
} from 'flowbite-react';
import './index.css';

export default function EnquiryForm() {
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [originalData, setOriginalData] = useState(null);
  const [enquirylist, setenquirylist] = useState([]);
  const [formdata, setdata] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    _id: ''
  });

  // Fetch enquiry list
  const getEnquiry = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/website/enquiry/view");
      const finalData = res.data;
      if (finalData.status === 1) {
        setenquirylist(finalData.enquirylist);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete row
  const delrow = async (delid) => {
    try {
      await axios.delete(`http://localhost:8000/api/website/enquiry/delete/${delid}`);
      toast.success("Data deleted successfully");
      getEnquiry();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete enquiry");
    }
  };

  // Load row into form for editing
  const editrow = async (editid) => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/website/enquiry/single/${editid}`
      );
      if (res.data.status === 1) {
        setdata(res.data.enquiry);
        setIsEditing(true);
        setEditId(editid);
      } else {
        toast.error("Enquiry not found");
      }
    } catch (err) {
      console.error("Error fetching enquiry:", err);
      toast.error("Failed to fetch enquiry");
    }
  };

  // Insert / Update handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing && editId) {
        const res = await axios.put(
          `http://localhost:8000/api/website/enquiry/update/${editId}`,
          formdata,
          { headers: { "Content-Type": "application/json" } }
        );
        toast.success(res.data.message || "Enquiry updated successfully");
      } else {
        const res = await axios.post(
          "http://localhost:8000/api/website/enquiry/insert",
          formdata,
          { headers: { "Content-Type": "application/json" } }
        );
        toast.success(res.data.message || "Enquiry added successfully");
      }

      setdata({ name: "", email: "", phone: "", message: "" });
      setIsEditing(false);
      setEditId(null);

      getEnquiry();
    } catch (err) {
      console.error("Error saving enquiry:", err);
      toast.error("Failed to save enquiry");
    }
  };

  // Input handler
  const getvalue = (e) => {
    let inputname = e.target.name;
    let inputvalue = e.target.value;
    setdata({ ...formdata, [inputname]: inputvalue });
  };

  useEffect(() => {
    getEnquiry();
  }, []);




  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000} // 3 seconds
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <h1 className="text-center font-bold text-[40px]">Enquiry</h1>



      <div className="grid grid-cols-[30%_auto] gap-[30px]">
        <div className=" m-10 bg-gray-200 p-4 text-[20px] font-bold">

          <h1 className='flex justify-center mb-3'>ENQUIRY FORM</h1>
          <form onSubmit={handleSubmit}>
            <div className="py-3">
              <label>Name</label>
              <div><input type="text" value={formdata.name} onChange={getvalue} name="name" placeholder="enter your name" required /></div>
            </div>
            <div className="py-3">
              <label>EMAIL</label>
              <div><input type="email" name="email" value={formdata.email} onChange={getvalue} placeholder="enter your EMAIL" required /></div>
            </div>
            <div className="py-3">
              <label>Phone number</label>
              <div><input type="text" value={formdata.phone} name="phone" placeholder="enter your phone number" onChange={getvalue} required /></div>
            </div>
            <div className="py-3">
              <label>Message</label>
              <div><textarea name="message" onChange={getvalue} value={formdata.message} placeholder="enter your message"></textarea></div>
            </div>
            <div className="py-3">
              <Button
                type="submit"
                name="save"
                className="px-3 py-2 bg-blue-300 text-white hover:bg-blue-400 rounded-md"
              >
                Save
              </Button>
            </div>
          </form>
        </div>
        <div className='m-10'>
          <h2 className='text-[20px] font-bold'>Enquiry list</h2>
          <div className="overflow-x-auto">
            <Table >
              <TableHead>
                <TableRow>
                  <TableHeadCell>SR NO.</TableHeadCell>
                  <TableHeadCell>Name</TableHeadCell>
                  <TableHeadCell>email</TableHeadCell>

                  <TableHeadCell>Phone</TableHeadCell>
                  <TableHeadCell>
                    <span className="sr-only">Delete</span>
                    Delete</TableHeadCell>
                  <TableHeadCell>
                    <span className="sr-only">Edit</span>
                    edit</TableHeadCell>




                </TableRow>
              </TableHead>

              <TableBody className="divide-y">

                {
                  enquirylist.length > 0 && enquirylist.map((item, index) => (
                    <TableRow
                      key={item._id}
                      className="bg-white dark:border-gray-700 dark:bg-gray-800"
                    >
                      <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                        {index + 1}
                      </TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.email}</TableCell>
                      <TableCell>{item.phone}</TableCell>
                      <TableCell>
                        <button onClick={() => {
                          delrow(item._id)

                        }
                        } className='text-white bg-red-500 rounded-md px-4 py-2'>Delete</button>
                      </TableCell>
                      <TableCell>
                        <button onClick={() => {
                          editrow(item._id)

                        }
                        } className='text-white bg-blue-500 rounded-md px-4 py-2'>edit</button>
                      </TableCell>
                    </TableRow>
                  ))
                }





              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </>
  );
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EnquiryForm />
  </StrictMode>
);