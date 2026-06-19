import { useForm } from "react-hook-form"

export default function FormComp(props) {
    const { register, handleSubmit, formState } = useForm();
    return <>
        <form onSubmit={handleSubmit((data) => {
            alert(JSON.stringify(data))
        })}>
            <table className="tbl tbl-striped">
                <thead>
                    <tr><th></th><th></th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td><input type="email" name="email" {...register("email")} /></td>
                        <td><input type="submit" value="Submit" /></td>
                    </tr>
                </tbody>
            </table>
        </form>
    </>
}