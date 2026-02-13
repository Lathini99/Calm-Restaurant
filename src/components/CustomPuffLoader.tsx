
import { PuffLoader } from 'react-spinners';
import { useLoaderStore } from "../store/useLoaderStore"

type Props = {}

export default function CustomPuffLoader({ }: Props) {
    const { loading } = useLoaderStore();
    return (
        <>
            {loading && (
                <div className="absolute inset-0 z-50 flex items-center justify-center" >
                    <PuffLoader color="#C3375F" size={100} />
                </div>
            )}

        </>


    )
}