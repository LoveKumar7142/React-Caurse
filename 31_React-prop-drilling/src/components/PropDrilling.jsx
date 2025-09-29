export const ParentElement = () => {
  return (
    <div>
      <h1>Parent Component</h1>
      <ChildComponent data = "React Js"/>
    </div>
  )
}

const ChildComponent = ({data}) => {
    return (
        <div>
            <h2>Child component</h2>
            <GrandCild data = {data} />
        </div>
    )
}

const GrandCild = ({data}) => {
    return (
        <div>
            <h3>Grand Child Component</h3>
            <GrandGrandChild data = {data} />
        </div>
    )
}

const GrandGrandChild = ({data}) => {
    return (
        <div>
            <h4>Grand Grand Child Component</h4>
            <p>I love {data}</p>
        </div>
    )
}

