import { useFormik } from "formik";

const FormCompA = (props) => {
    const formik = useFormik({
        initialValues: {
            email:''
        },
        onSubmit: (d) => {
            alert(JSON.stringify(d))
        }
    })
    return <>
        <form onSubmit={formik.handleSubmit}>
            <input type="email" name="email" onChange={formik.handleChange} />
            <br />
            <input type="submit" value="Send" />
        </form>
    </>
}

export default FormCompA;