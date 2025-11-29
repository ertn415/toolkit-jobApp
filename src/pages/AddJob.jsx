import { v4 } from "uuid";
import AutoInput from "../components/AutoInput";
import Select from "../components/Select";
import SubmitButton from "../components/SubmitButton";
import { statusOpt, typeOpt } from "../constants";
import api from "../utils/api";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { createJob, setError } from "../app/slices/jobSlice";
import { useNavigate } from "react-router-dom";

const AddJob = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    //create formData
    const formData = new FormData(e.target);

    const newJobData = Object.fromEntries(formData.entries());
    newJobData.id = v4();
    newJobData.date = Date.now();

    api
      .post("/jobs", newJobData)
      .then(() => {
        toast.success("Job added successfully!", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        //save the newJob in the store
        dispatch(createJob(newJobData));
        navigate("/");
      })
      .catch((err) => {
        dispatch(setError(err.message));
        toast.error("Failed to add the job!");
      });
  };

  return (
    <div className="add-page">
      <section className="container">
        <h2>Add New Job</h2>
        <form onSubmit={handleSubmit}>
          <AutoInput label={"Position"} name={"position"} />
          <AutoInput label={"Company"} name={"company"} />
          <AutoInput label={"Location"} name={"location"} />

          <Select label={"Status"} options={statusOpt} name="status" />
          <Select label={"Type"} options={typeOpt} name="type" />

          <div>
            <SubmitButton text={"Create"} />
          </div>
        </form>
      </section>
    </div>
  );
};

export default AddJob;
