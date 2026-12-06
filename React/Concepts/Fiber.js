/* 
						REACT FIBER

		Fiber is a system that React uses to keep track
		and save all necessary information of a component.
		Fiber is similar to the DOM tree, every component has 
		a fiber object that tells React the state, child components
		and props of that component.



				<App>
					<Navigation/>
					<Header/>
				<App/>


				fiber = {
						type: App
						state: 0,
						children: [
							{
							  type: Navigation,
								state: "home",
								children: []
							},
							{ 
								type: Header,
								state: null,
								children: []
							}
						]
			  }


*/
