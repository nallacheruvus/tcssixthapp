import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import Register from "./Register";

function FormCompB(props) {
    const counter = useSelector(state => state);
    const dispatch = useDispatch();
    const formik = useFormik({
        initialValues: {
            id: '',
            name: '',
            email: '',
            mobile: ''
        },
        onSubmit: (data) => {
            const per =new Register(data.id, data.name, data.email, data.mobile);
            dispatch({ type: 'Person', value: (per) });
            // alert(JSON.stringify(data))
        }
    })
    return <>
        <form onSubmit={formik.handleSubmit}>
            <table className="tbl tbl-striped">
                <thead>
                    <tr><th></th><th></th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Id</td><td><input type="number" name="id" onChange={formik.handleChange} /></td>
                    </tr>
                    <tr>
                        <td>Name</td><td><input type="text" name="name" onChange={formik.handleChange} /></td>
                    </tr>
                    <tr>
                        <td>Email</td><td><input type="email" name="email" onChange={formik.handleChange} /></td>
                    </tr>
                    <tr>
                        <td>Mobile</td> <td><input type="text" name="mobile" onChange={formik.handleChange} /></td>
                    </tr>
                    <tr>
                        <td><input type="submit" value="Submit" className="btn btn-primary" /></td>
                        <td><input type="reset" value="Cancel" className="btn btn-danger" /></td>
                    </tr>
                </tbody>
            </table>
        </form>
        <br /><hr /><br />
        <div className="alert alert-warning">
            <h1>{ JSON.stringify(counter.person)}</h1>
        </div>
    </>
}

export default FormCompB;