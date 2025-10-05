import { Component } from 'react';

interface Person {
  fullName: string;
  bio: string;
  imgSrc: string;
  profession: string;
}

interface AppState {
  Person: Person;
  shows: boolean;
  timeSinceMount: number;
}

class App extends Component<{}, AppState> {
  private intervalId: number | null = null;

  constructor(props: {}) {
    super(props);
    this.state = {
      Person: {
        fullName: 'John Wizi',
        bio: 'Passionate software engineer with a love for creating elegant solutions to complex problems. I enjoy hiking, photography, and exploring new technologies.',
        imgSrc: '/src/images/IMG_1537.PNG',
        profession: 'Full Stack Developer'
      },
      shows: false,
      timeSinceMount: 0
    };
  }

  componentDidMount() {
    this.intervalId = window.setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) {
      return `${secs} second${secs !== 1 ? 's' : ''}`;
    }
    return `${mins} minute${mins !== 1 ? 's' : ''} ${secs} second${secs !== 1 ? 's' : ''}`;
  };

  render() {
    const { Person, shows, timeSinceMount } = this.state;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-slate-800">Profile Viewer</h1>
              <p className="text-sm text-slate-500">
                Component mounted {this.formatTime(timeSinceMount)} ago
              </p>
            </div>

            <button
              onClick={this.toggleShow}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md"
            >
              {shows ? 'Hide Profile' : 'Show Profile'}
            </button>

            {shows && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex justify-center">
                  <img
                    src={Person.imgSrc}
                    alt={Person.fullName}
                    className="w-32 h-32 rounded-full object-cover border-4 border-slate-200 shadow-md"
                  />
                </div>

                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-bold text-slate-800">
                    {Person.fullName}
                  </h2>
                  <p className="text-slate-600 font-medium">
                    {Person.profession}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-700 leading-relaxed">
                    {Person.bio}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default App;
