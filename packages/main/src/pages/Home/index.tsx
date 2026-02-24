import Guide from '@/components/Guide';
import { trim } from '@/utils/format';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import styles from './index.less';
import { useQiankunStateForSlave } from '@/app';

const HomePage: React.FC = () => {
  const { name } = useModel('global');
  const {globalState, setGlobalState} = useQiankunStateForSlave()
  console.log('globalState :>> ', globalState);

  return (
    <PageContainer ghost>
      <div className={styles.container}>
        <Guide name={trim(name)} />
        <input
          value={globalState.slogan}
          onInput={(event) => setGlobalState({ slogan: event.target.value })}
        />
      </div>
    </PageContainer>
  );
};

export default HomePage;
