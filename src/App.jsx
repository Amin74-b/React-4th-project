import React from "react";

class App extends React.Component {
  // هنا نعرفو الـ state
  state = {
    person: {
      fullName: "Riyad Mahrez",
      bio: "لاعب كرة قدم جزائري يلعب في نادي الأهلي السعودي ومنتخب الجزائر.",
      imgSrc: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Riyad_Mahrez_2018.jpg",
      profession: "لاعب كرة قدم"
    },
    shows: false, // باش نتحكمو واش البروفايل مبين ولا مخبي
    timeSinceMount: 0 // عداد الوقت منين بدا الـcomponent يخدم
  };

  // هذي تتخدم غير كي الـcomponent يتخلق لأول مرة
  componentDidMount() {
    // setInterval يخدم كود كل ثانية
    this.interval = setInterval(() => {
      // نزيدو 1 في الوقت كل ثانية
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  // هذي تتنادى كي component يتنحى (نمسحو التايمر باش مايبقاش يخدم)
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // دالة تقلب الـshow (باش تبين ولا تخبي البروفايل)
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>بروفايل اللاعب</h1>

        {/* الزر باش نبدلو الحالة */}
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          {shows ? "خبي البروفايل" : "بين البروفايل"}
        </button>

        {/* نبينو المعلومات غير كي show تكون true */}
        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              width="200"
              style={{ borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        {/* تايمر */}
        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          الوقت منين بدا component يخدم: {timeSinceMount} ثانية
        </p>
      </div>
    );
  }
}

export default App;
