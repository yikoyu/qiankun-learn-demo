import Guide from '@/components/Guide';
import { trim } from '@/utils/format';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import styles from './index.less';

const HomePage: React.FC = () => {
  const { name } = useModel('global');
  const masterProps = useModel('@@qiankunStateFromMaster');

  return (
    <PageContainer ghost>
      <div className={styles.container}>
        <Guide name={trim(name) + '-subapp-react 微前端'} />
        <div>{JSON.stringify(masterProps?.globalState)}</div>
      </div>
    </PageContainer>
  );
};

export default HomePage;
