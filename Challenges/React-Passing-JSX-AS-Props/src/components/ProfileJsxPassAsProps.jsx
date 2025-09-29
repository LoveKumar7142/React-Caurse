import { ProfileTakeProps } from "./ProfileTakeProps"

export const Profile = () => {

    return (
        <>
            <ProfileTakeProps
                name="Jhon"
                age={30}
                greeting={
                    <div>
                        <strong>Hello I am Jhon</strong>
                    </div>
                }>
                <p>More Information Click to watch</p>
                <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ">
                    <button>Watch Now</button>
                </a>
            </ProfileTakeProps>

            <ProfileTakeProps
                name="Alice"
                age={36}
                greeting={
                    <div>
                        <strong>Hello I am Alice</strong>
                    </div>
                }>
                <p>More Information Click to watch</p>
                <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ">
                    <button>Watch Now</button>
                </a>
            </ProfileTakeProps>
        </>
    )
}