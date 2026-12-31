import { Fragment } from 'react';
import { ProjectHeader } from 'components/Projects/ProjectHeader';
import './Projects.css';

export default ({ status, sourceCode, banner, reference }) => {
	return (
		<Fragment>
			<ProjectHeader status={status} source={sourceCode} banner={banner} reference={reference} />
			<h5>Summary</h5>
			<section className='summary'>

				This is an original idea that i'm actively working on.
				After gaining some confidence with this tech-stack on Project Emil I decided it was time to do something new. Aiming for a small scale, because i'd actually
				like to finish it, but it's planned to be a polished small game. It's coming along nicely and i'm learning a tonne, but there is still a long way to go!
				<p>It's built in <bold>Phaser 4 & TypeScript</bold> and brought to life with <a href='https://pixelfrog-assets.itch.io/tiny-swords'>this asset pack</a></p>
			</section>

			<h5>Update: December 2026</h5>
			<p>The first commit for this project was 9 months ago.
				In that time, it has grown, shrunk & adapted to a changing design.
				Building something big enough to standalone, yet small enough to finish has always been a challenge. And this project has taken some time to find itself.
			</p>
			<br></br>

			<p>Reflection on this year wouldn't be complete without thoughts on AI.
				<br></br>
				Moving from a purely human workflow, to integrating an AI assistant has been a fundamental change. Knowing when to step forward and when to step back
				is something i'm sure will be familiar to every developer today.
				Whilst some of the mundane tasks are simplified, i've kept feature development firmly in my hands, though enhanced with a tighter feedback loop
				and rapid iteration. It's true to say that development will not be the same again.
				<br></br>
				<br></br>
				Going into 2027, the challenge ahead goes beyond code. As a hobbyist solo-dev, time is limited, ethical considerations of art & assets gain a lot of
				attention & marketing now sits beneath the shadow of bad actors and cloning.
				Ultimately, this technology is not going anywhere and i'm spending time thinking about how to best utilise it in a way that feels right to me.
				<br></br>
				<br></br>
				One thing is for certain. This is my hobby, I have no need to outsource what brings me joy.

			</p>



			<section className='body'>

				<div className='centered' style={{ marginTop: '25px' }}>
					<img src='images/Viv/Viv_1.png' />
					<img src='images/Viv/Viv_2.png' />
				</div>
			</section>

		</Fragment>
	);
};
