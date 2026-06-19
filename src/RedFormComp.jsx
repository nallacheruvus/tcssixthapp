import { useForm } from "react-hook-form"
import Register from "./Register";
import { useDispatch, useSelector } from "react-redux";

export default function RedFormComp(props) {
    const { register, handleSubmit, formState } = useForm();
    const counter = useSelector(state => state);
    const dispatch = useDispatch();
    return <>
        <form onSubmit={handleSubmit((data) => {
            const per =new Register(data.id, data.name, data.email, data.mobile);
            dispatch({ type: 'Person', value: (per) });
            // alert(JSON.stringify(per))
        })}>
            <table className="tbl tbl-striped">
                <thead>
                    <tr><th></th><th></th></tr>
                </thead>
                <tbody>
                    <tr>
                       <td>Id</td><td><input type="number" name="id" {...register("id")} /></td>
                    </tr>
                    <tr>
                        <td>Name</td><td><input type="text" name="name" {...register("name")} /></td>
                    </tr>
                    <tr>
                        <td>Email</td><td><input type="email" name="email" {...register("email")} /></td>
                    </tr>
                    <tr>
                       <td>Mobile</td> <td><input type="text" name="mobile" {...register("mobile")} /></td>
                    </tr>
                    <tr>
                        <td><input type="submit" value="Submit" className="btn btn-primary" /></td>
                        <td><input type="reset" value="Cancel" className="btn btn-danger" /></td>
                    </tr>
                </tbody>
            </table>
        </form>
        <br /><hr /><br />
        Value in store:<br/>
        <div className="jumbotron">
            <h5 className="alert">
                {JSON.stringify(counter.person)}
            </h5>
        </div>
    </>
}