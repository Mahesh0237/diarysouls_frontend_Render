import Employeeapi from '@/components/api/Employeeapi';
import Errorpanel from '@/components/shared/Errorpanel';
import { useEmployeDetails } from '@/components/zustand/useEmployeDetails';
import { Button, Card, Group, Loadingoverlay } from '@nayeshdaggula/tailify';
import { IconArrowLeft } from '@tabler/icons-react';
import dynamic from 'next/dynamic';
import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const Sharedpermissionlist = dynamic(() => import('./Sharedpermissionlist'), { ssr: false })

function Permissionpopup({ closePermissionsModel, roleId, reloadGetRolesInfo }) {
  const access_token = useEmployeDetails(state => state.access_token);

  const [mainPages, setMainPages] = useState([]);
  const updateMainPages = (value) => {
    setMainPages(value);

    if (value.includes('employee_page') !== mainPages?.includes('employee_page')) {
      if (value.includes('employee_page')) {
        const defaults = ['add_employee', 'edit_employee', 'delete_employee', 'view_employee', 'personalinfo_tab', 'change_password_tab'];
        setEmployeePage(prev => [...new Set([...prev, ...defaults])]);
      } else {
        setEmployeePage([]);
      }
    }

    if (value.includes('diaries_page') !== mainPages?.includes('diaries_page')) {
      if (value.includes('diaries_page')) {
        const defaults = ['view_diary', 'featured_diary', 'unfeatured_diary', 'suspend_diary', 'unsuspend_diary', 'delete_diary'];
        setDiariesPage(prev => [...new Set([...prev, ...defaults])]);
      } else {
        setDiariesPage([]);
      }
    }

    if (value.includes('users_page') !== mainPages?.includes('users_page')) {
      if (value.includes('users_page')) {
        const defaults = ['add_user', 'edit_user', 'view_user', 'delete_user', 'personalinfo_tab', 'change_password_tab'];
        setUsersPage(prev => [...new Set([...prev, ...defaults])]);
      } else {
        setUsersPage([]);
      }
    }

    if (value.includes('teams_page') !== mainPages?.includes('teams_page')) {
      if (value.includes('teams_page')) {
        const defaults = ['add_team', 'edit_team', 'delete_team'];
        setTeamPage(prev => [...new Set([...prev, ...defaults])]);
      } else {
        setTeamPage([]);
      }
    }

    if (value.includes('enquires_page') !== mainPages?.includes('enquires_page')) {
      if (value.includes('enquires_page')) {
        const defaults = ['view_enquiry', 'delete_enquiry'];
        setEnquiresPage(prev => [...new Set([...prev, ...defaults])]);
      } else {
        setEnquiresPage([]);
      }
    }

    if (value.includes('settings_page') !== mainPages?.includes('settings_page')) {
      if (value.includes('settings_page')) {
        const defaults = ['companyinfo_tab', 'themesettings_tab', 'other_settings', 'update_company_info', 'update_logos', 'add_category', 'edit_category', 'delete_category'];
        setSettingsPage(prev => [...new Set([...prev, ...defaults])]);
      } else {
        setSettingsPage([]);
      }
    }

    if (value.includes('withdrawal_page') !== mainPages?.includes('withdrawal_page')) {
      if (value.includes('withdrawal_page')) {
        const defaults = ['view_withdrawal', 'update_withdrawal', 'cancel_withdrawal'];
        setWithdrawalPage(prev => [...new Set([...prev, ...defaults])]);
      } else {
        setWithdrawalPage([]);
      }
    }

  }

  const [employeePage, setEmployeePage] = useState([]);
  const updateEmployeePage = (value) => {
    setEmployeePage(value);
    if (value.length > 0 && !(mainPages || []).includes('employee_page')) {
      setMainPages([...(mainPages || []), 'employee_page']);
    } else if (value.length === 0 && (mainPages || []).includes('employee_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'employee_page'));
    }
  };

  const [enquiresPage, setEnquiresPage] = useState([]);
  const updateEnquiresPage = (value) => {
    setEnquiresPage(value);
    if (value.length > 0 && !(mainPages || []).includes('enquires_page')) {
      setMainPages([...(mainPages || []), 'enquires_page']);
    } else if (value.length === 0 && (mainPages || []).includes('enquires_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'enquires_page'));
    }
  };

  const [settingsPage, setSettingsPage] = useState([])
  const updateSettingsPage = (value) => {
    setSettingsPage(value)
    if (value.length > 0 && !(mainPages || []).includes('settings_page')) {
      setMainPages([...(mainPages || []), 'settings_page']);
    } else if (value.length === 0 && (mainPages || []).includes('settings_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'settings_page'));
    }
  }

  const [usersPage, setUsersPage] = useState([]);
  const updateUsersPage = (value) => {
    setUsersPage(value)
    if (value.length > 0 && !(mainPages || []).includes('users_page')) {
      setMainPages([...(mainPages || []), 'users_page']);
    } else if (value.length === 0 && (mainPages || []).includes('users_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'users_page'));
    }
  }

  const [teamPage, setTeamPage] = useState([]);
  const updateTeamPage = (value) => {
    setTeamPage(value)
    if (value.length > 0 && !(mainPages || []).includes('teams_page')) {
      setMainPages([...(mainPages || []), 'teams_page']);
    } else if (value.length === 0 && (mainPages || []).includes('teams_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'teams_page'));
    }
  }


  const [diariesPage, setDiariesPage] = useState([]);
  const updateDiariesPage = (value) => {
    setDiariesPage(value)
    if (value.length > 0 && !(mainPages || []).includes('diaries_page')) {
      setMainPages([...(mainPages || []), 'diaries_page']);
    } else if (value.length === 0 && (mainPages || []).includes('diaries_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'diaries_page'));
    }
  }

  const [withdrawalPage, setWithdrawalPage] = useState([]);
  const updateWithdrawalPage = (value) => {
    setWithdrawalPage(value)
    if (value.length > 0 && !(mainPages || []).includes('withdrawal_page')) {
      setMainPages([...(mainPages || []), 'withdrawal_page']);
    } else if (value.length === 0 && (mainPages || []).includes('withdrawal_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'withdrawal_page'));
    }
  }

  const [paymentHistoryPage, setPaymentHistoryPage] = useState([]);
  const updatePaymentHistoryPage = (value) => {
    setPaymentHistoryPage(value)
    if (value.length > 0 && !(mainPages || []).includes('payment_history_page')) {
      setMainPages([...(mainPages || []), 'payment_history_page']);
    } else if (value.length === 0 && (mainPages || []).includes('payment_history_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'payment_history_page'));
    }
  }

  const [adminWalletPage, setAdminWalletPage] = useState([]);
  const updateAdminWalletPage = (value) => {
    setAdminWalletPage(value)
    if (value.length > 0 && !(mainPages || []).includes('admin_wallet_page')) {
      setMainPages([...(mainPages || []), 'admin_wallet_page']);
    } else if (value.length === 0 && (mainPages || []).includes('admin_wallet_page')) {
      setMainPages((mainPages || []).filter(page => page !== 'admin_wallet_page'));
    }
  }


  const [isLoading, setIsLoading] = useState(false);
  const [errorMessages, setErrorMessages] = useState('');
  const updatePermissions = (roleId) => {
    setIsLoading(true);

    Employeeapi.post('rolesupdatepermissions', {
      mainPages: mainPages,
      employeePage: employeePage,
      usersPage: usersPage,
      diariesPage: diariesPage,
      enquiresPage: enquiresPage,
      teamPage: teamPage,
      settingsPage: settingsPage,
      withdrawalPage: withdrawalPage,
      paymentHistoryPage: paymentHistoryPage,
      adminWalletPage: adminWalletPage,
      roleId: roleId
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${access_token}`
      }
    })
      .then(res => {
        let data = res.data;
        if (data.status === 'error') {
          toast.error(error.message);
          setIsLoading(false);
          return false;
        }
        toast.success("Permissions Updated Sucessfully");
        closePermissionsModel();
        setIsLoading(false);
        return false;
      })
      .catch(error => {
        setErrorMessages(error);
        setIsLoading(false)
        return false;
      })
  }

  async function getPermissions(roleId) {
    await Employeeapi.get('getrolespermissions', {
      params: {
        roleId: roleId
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${access_token}`
      }
    })
      .then(res => {
        let data = res.data;
        if (data.status === 'error') {
          toast.error(data.message);
          setIsLoading(false);
          return false;
        }

        let permissions = data.permissionsData;
        setMainPages(permissions?.main_page ? permissions?.main_page : []);
        setEmployeePage(permissions?.employee_page ? permissions?.employee_page : []);
        setDiariesPage(permissions?.diaries_page ? permissions?.diaries_page : []);
        setTeamPage(permissions?.team_page ? permissions?.team_page : []);
        setEnquiresPage(permissions?.enquires_page ? permissions?.enquires_page : []);
        setUsersPage(permissions?.users_page ? permissions?.users_page : []);
        setSettingsPage(permissions?.settings_page ? permissions?.settings_page : []);
        setWithdrawalPage(permissions?.withdrawal_page ? permissions?.withdrawal_page : []);
        setPaymentHistoryPage(permissions?.payment_history_page ? permissions?.payment_history_page : []);
        setAdminWalletPage(permissions?.admin_wallet_page ? permissions?.admin_wallet_page : []);
        setIsLoading(false);
        return false;
      })
      .catch(error => {
        let finalresponse;
        if (error.response !== undefined) {
          finalresponse = {
            'message': error.message,
            'server_res': error.response.data
          };
        } else {
          finalresponse = {
            'message': error.message,
            'server_res': null
          };
        }
        setErrorMessages(finalresponse);
        setIsLoading(false)
        return false;
      })
  }

  useEffect(() => {
    setIsLoading(true)
    getPermissions(roleId)
  }, [roleId])

  return (
    <Card withBorder={false} padding={'0px'}>
      <Card.Section padding='0px' className='pb-3'>
        <Group justify="space-between" className='flex justify-between items-center'>
          <p className='max-sm:text-sm text-lg font-bold'>Permissions</p>
          <button
            onClick={closePermissionsModel}
            className="cursor-pointer group flex items-center px-3 py-2 border-[0.8px] border-[#044093] hover:bg-[#044093] hover:text-white text-[#044093] rounded-lg text-sm"
          >
            <IconArrowLeft size={20} className='group-hover:text-white text-[#044093]' />
            <span className="group-hover:text-white">Close</span>
          </button>
        </Group>
      </Card.Section>
      <Card.Section className="h-fit max-h-[60vh] overflow-auto" padding='0px'>
        <Sharedpermissionlist
          mainPages={mainPages ? mainPages : []}
          updateMainPages={updateMainPages}
          employeePage={employeePage ? employeePage : []}
          updateEmployeePage={updateEmployeePage}
          settingsPage={settingsPage ? settingsPage : []}
          updateSettingsPage={updateSettingsPage}
          usersPage={usersPage ? usersPage : []}
          updateUsersPage={updateUsersPage}
          diariesPage={diariesPage ? diariesPage : []}
          updateDiariesPage={updateDiariesPage}
          enquiresPage={enquiresPage ? enquiresPage : []}
          updateEnquiresPage={updateEnquiresPage}
          teamPage={teamPage ? teamPage : []}
          updateTeamPage={updateTeamPage}
          withdrawalPage={withdrawalPage ? withdrawalPage : []}
          updateWithdrawalPage={updateWithdrawalPage}
          paymentHistoryPage={paymentHistoryPage ? paymentHistoryPage : []}
          updatePaymentHistoryPage={updatePaymentHistoryPage}
          adminWalletPage={adminWalletPage ? adminWalletPage : []}
          updateAdminWalletPage={updateAdminWalletPage}
        />
      </Card.Section>
      <Card.Section padding='0px' className='pt-3 border-none'>
        <Group justify="flex-end">
          <Button className='!bg-[#044093] ] px-3 py-2' onClick={() => updatePermissions(roleId)}>
            Update Permissions
          </Button>
        </Group>
        {isLoading &&
          <Loadingoverlay visible={isLoading} />
        }
      </Card.Section>
      {errorMessages &&
        <Errorpanel errorMessages={errorMessages} />
      }
    </Card>
  )
}

export default Permissionpopup;