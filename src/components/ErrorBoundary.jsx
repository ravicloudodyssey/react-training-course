import React from 'react'

export default class ErrorBoundary extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        };
    }

    componentDidCatch(error, errorInfo) {
        console.log('Error caught:', error);
        console.log('Error details:', errorInfo);
        console.log(errorInfo.componetStack)
    }

    // when error occurs hasError becomes true then render() displays the fallback UI

  render() {
    if (this.state.hasError){
        return (
      <div className='error-container'>
        <h2>Something Went Wrong</h2> 
        <p>Please Try Again later. . . !</p>   
      </div>
    );
    }

    
    
    return this.props.children;
  }
}

